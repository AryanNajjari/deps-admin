import { useState, useEffect } from 'react'

function App() {
  const [role, setRole] = useState('')
  const [adminFile, setAdminFile] = useState(null)
  const [uploadStatus, setUploadStatus] = useState('')
  const [documents, setDocuments] = useState([])
  const [loading, setLoading] = useState(false)

  // --- 1. Load the list of documents from the backend ---
  const fetchDocuments = async () => {
    setLoading(true)
    try {
      const res = await fetch("https://deps-chatbot.onrender.com/admin/documents")
      const data = await res.json()
      setDocuments(data)
    } catch (err) {
      console.error("Failed to fetch documents", err)
    } finally {
      setLoading(false)
    }
  }

  // Run this when the page first loads
  useEffect(() => {
    fetchDocuments()
  }, [])

  // --- 2. Handle New Uploads ---
  const handleUpload = async () => {
    if (!adminFile || !role) {
      alert("Select a department and a file!")
      return
    }

    const formData = new FormData()
    formData.append("file", adminFile)
    formData.append("role", role)

    setUploadStatus("Uploading...")

    try {
      const res = await fetch("https://deps-chatbot.onrender.com/admin/upload", {
        method: "POST",
        body: formData,
      })
      if (res.ok) {
        setUploadStatus("✅ Upload Successful!")
        setAdminFile(null)
        fetchDocuments() // Refresh the list automatically
      }
    } catch (err) {
      setUploadStatus("❌ Upload Failed.")
    }
  }

  // --- 3. Handle Deleting ---
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this document?")) return

    try {
      const res = await fetch(`https://deps-chatbot.onrender.com/admin/documents/${id}`, {
        method: "DELETE",
      })
      if (res.ok) {
        // Remove the item from our screen immediately
        setDocuments(documents.filter(doc => doc.id !== id))
      }
    } catch (err) {
      alert("Delete failed.")
    }
  }

  return (
    <div style={{ padding: 40, fontFamily: 'sans-serif', maxWidth: '900px', margin: '0 auto' }}>
      <h1>🛠️ Admin Knowledge Portal</h1>
      
      {/* UPLOAD SECTION */}
      <div style={{ background: '#f4f4f4', padding: 20, borderRadius: 10, marginBottom: 30 }}>
        <h3>Upload New Knowledge</h3>
        <select value={role} onChange={(e) => setRole(e.target.value)} style={{ padding: 10, marginRight: 10 }}>
          <option value="">--Select Dept--</option>
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
          <option value="Engineering">Engineering</option>
        </select>
        <input type="file" onChange={(e) => setAdminFile(e.target.files[0])} />
        <button onClick={handleUpload} style={{ padding: '10px 20px', background: 'green', color: 'white', border: 'none', borderRadius: 5, cursor: 'pointer' }}>
          Upload
        </button>
        <p>{uploadStatus}</p>
      </div>

      {/* DATA LIST SECTION */}
      <h3>Current Knowledge Base</h3>
      {loading ? <p>Loading documents...</p> : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '2px solid #333' }}>
              <th>Role</th>
              <th>Content (Preview)</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {documents.map((doc) => (
              <tr key={doc.id} style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px', fontWeight: 'bold' }}>{doc.role}</td>
                <td style={{ padding: '10px', fontSize: '0.9em' }}>
                  {doc.content.substring(0, 100)}...
                </td>
                <td style={{ padding: '10px' }}>
                  <button 
                    onClick={() => handleDelete(doc.id)}
                    style={{ background: 'red', color: 'white', border: 'none', padding: '5px 10px', borderRadius: 4, cursor: 'pointer' }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default App