// src/pages/Admin.jsx
import React, { useEffect, useState, useMemo } from "react";
import "./Admin.css";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "../Firebase";
import { useNavigate } from "react-router-dom";

function Admin() {
  const [messages, setMessages] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [activeTab, setActiveTab] = useState("contacts");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 7;
  const navigate = useNavigate();

  // Auth check
  useEffect(() => {
    const isAdmin = localStorage.getItem("isAdmin");
    if (isAdmin !== "true") {
      navigate("/admin-login");
    }
  }, [navigate]);

  // Fetch data
  useEffect(() => {
    const fetchMessages = async () => {
      const querySnapshot = await getDocs(collection(db, "contacts"));
      const data = querySnapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
      }));
      setMessages(data);
    };

    const fetchBookings = async () => {
      const querySnapshot = await getDocs(collection(db, "bookings"));
      const data = querySnapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
      }));
      setBookings(data);
    };

    fetchMessages();
    fetchBookings();
  }, []);

  // Delete
  const handleDelete = async (collectionName, id, type) => {
    if (window.confirm(`Are you sure you want to delete this ${type}?`)) {
      await deleteDoc(doc(db, collectionName, id));
      if (type === "message") {
        setMessages(messages.filter((msg) => msg.id !== id));
      } else {
        setBookings(bookings.filter((b) => b.id !== id));
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    navigate("/admin-login");
  };

  // CSV export
  const exportToCSV = (data, filename) => {
    if (!data || !data.length) return;
    const headers = Object.keys(data[0]);
    const csvRows = [
      headers.join(","),
      ...data.map((row) =>
        headers
          .map((field) =>
            `"${(row[field] ?? "").toString().replace(/"/g, '""')}"`
          )
          .join(",")
      ),
    ];
    const csvString = csvRows.join("\n");
    const blob = new Blob([csvString], { type: "text/csv" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
  };

  // Filtered data
  const filteredContacts = useMemo(() => {
    return messages.filter((msg) =>
      Object.values(msg)
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [messages, search]);

  const filteredBookings = useMemo(() => {
    return bookings.filter((b) =>
      Object.values(b)
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [bookings, search]);

  // Pagination
  const paginate = (data) => {
    const start = (currentPage - 1) * rowsPerPage;
    return data.slice(start, start + rowsPerPage);
  };

  const totalPages = (data) => Math.ceil(data.length / rowsPerPage);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSearch("");
    setCurrentPage(1);
  };

  return (
    <div className="admin-panel">
      <h2>Admin Panel</h2>
      <button onClick={handleLogout} className="logout-btn">
        Logout
      </button>

      {/* Tabs */}
      <div className="admin-tabs">
        <button
          className={activeTab === "contacts" ? "active" : ""}
          onClick={() => handleTabChange("contacts")}
        >
          Contact Messages
        </button>
        <button
          className={activeTab === "bookings" ? "active" : ""}
          onClick={() => handleTabChange("bookings")}
        >
          Bookings
        </button>
      </div>

      {/* Search bar */}
      <div className="search-bar">
        <input
          type="text"
          placeholder={`Search in ${activeTab}...`}
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
        />
      </div>

      {/* Contacts */}
      {activeTab === "contacts" && (
        <div className="tab-content">
          <button
            className="export-btn"
            onClick={() => exportToCSV(messages, "contacts.csv")}
          >
            Export Contacts CSV
          </button>

          <div className="message-table">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Check-in</th>
                  <th>Check-out</th>
                  <th>Message</th>
                  <th>Time</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {paginate(filteredContacts).map((msg) => (
                  <tr key={msg.id}>
                    <td>
                      {msg.firstName} {msg.lastName}
                    </td>
                    <td>{msg.email}</td>
                    <td>{msg.checkin}</td>
                    <td>{msg.checkout}</td>
                    <td>{msg.message}</td>
                    <td>{msg.timestamp?.toDate().toLocaleString()}</td>
                    <td>
                      <button
                        onClick={() =>
                          handleDelete("contacts", msg.id, "message")
                        }
                      >
                        🗑️ Delete
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredContacts.length === 0 && (
                  <tr>
                    <td colSpan="7">No contact messages found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="pagination">
            {Array.from(
              { length: totalPages(filteredContacts) },
              (_, i) => i + 1
            ).map((page) => (
              <button
                key={page}
                className={currentPage === page ? "active" : ""}
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Bookings */}
      {activeTab === "bookings" && (
        <div className="tab-content">
          <button
            className="export-btn"
            onClick={() => exportToCSV(bookings, "bookings.csv")}
          >
            Export Bookings CSV
          </button>

          <div className="message-table">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Room</th>
                  <th>Check-in</th>
                  <th>Check-out</th>
                  <th>Guests</th>
                  <th>Message</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {paginate(filteredBookings).map((b) => (
                  <tr key={b.id}>
                    <td>
                      {b.firstName} {b.lastName}
                    </td>
                    <td>{b.email}</td>
                    <td>{b.phone}</td>
                    <td>{b.roomType}</td>
                    <td>{b.checkIn}</td>
                    <td>{b.checkOut}</td>
                    <td>{b.guests}</td>
                    <td>{b.message}</td>
                    <td>
                      <button
                        onClick={() =>
                          handleDelete("bookings", b.id, "booking")
                        }
                      >
                        🗑️ Delete
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredBookings.length === 0 && (
                  <tr>
                    <td colSpan="9">No bookings found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="pagination">
            {Array.from(
              { length: totalPages(filteredBookings) },
              (_, i) => i + 1
            ).map((page) => (
              <button
                key={page}
                className={currentPage === page ? "active" : ""}
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Admin;
