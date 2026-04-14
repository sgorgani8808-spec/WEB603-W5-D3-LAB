import React from "react";

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      alldata: [],
      view: "list",
      editingId: null,
      singledata: {
        title: "",
        author: ""
      }
    };
  }

  componentDidMount() {
    this.getAllBooks();
  }

  getAllBooks = () => {
    this.setState({ loading: true });

    fetch("http://localhost:5000/books")
      .then((res) => res.json())
      .then((data) => {
        this.setState({
          alldata: data,
          loading: false
        });
      })
      .catch((error) => {
        console.log("Error fetching books:", error);
        this.setState({ loading: false });
      });
  };

  handleChange = (e) => {
    const { name, value } = e.target;

    this.setState({
      singledata: {
        ...this.state.singledata,
        [name]: value
      }
    });
  };

  showAddForm = () => {
    this.setState({
      view: "add",
      editingId: null,
      singledata: {
        title: "",
        author: ""
      }
    });
  };

  showEditForm = (book) => {
    this.setState({
      view: "edit",
      editingId: book._id,
      singledata: {
        title: book.title,
        author: book.author
      }
    });
  };

  goBackToList = () => {
    this.setState({
      view: "list",
      editingId: null,
      singledata: {
        title: "",
        author: ""
      }
    });
  };

  addBook = (e) => {
    e.preventDefault();

    fetch("http://localhost:5000/books", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(this.state.singledata)
    })
      .then((res) => res.json())
      .then(() => {
        this.getAllBooks();
        this.setState({
          view: "list",
          singledata: {
            title: "",
            author: ""
          }
        });
      })
      .catch((error) => {
        console.log("Error adding book:", error);
      });
  };

  updateBook = (e) => {
    e.preventDefault();

    fetch(`http://localhost:5000/books/${this.state.editingId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(this.state.singledata)
    })
      .then((res) => res.json())
      .then(() => {
        this.getAllBooks();
        this.setState({
          view: "list",
          editingId: null,
          singledata: {
            title: "",
            author: ""
          }
        });
      })
      .catch((error) => {
        console.log("Error updating book:", error);
      });
  };

  deleteBook = (id) => {
    fetch(`http://localhost:5000/books/${id}`, {
      method: "DELETE"
    })
      .then((res) => res.json())
      .then(() => {
        this.getAllBooks();
      })
      .catch((error) => {
        console.log("Error deleting book:", error);
      });
  };

  renderListView() {
    return (
      <div style={styles.box}>
        <button style={styles.addButton} onClick={this.showAddForm}>
          Add Book
        </button>

        <h2>Book List</h2>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Book Title</th>
              <th style={styles.th}>Author</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {this.state.alldata.map((book) => (
              <tr key={book._id}>
                <td style={styles.td}>{book.title}</td>
                <td style={styles.td}>{book.author}</td>
                <td style={styles.td}>
                  <button
                    style={styles.editButton}
                    onClick={() => this.showEditForm(book)}
                  >
                    Edit
                  </button>
                  <button
                    style={styles.deleteButton}
                    onClick={() => this.deleteBook(book._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  renderFormView(isEdit = false) {
    return (
      <div style={styles.box}>
        <h2>{isEdit ? "Edit Book" : "Add Book"}</h2>

        <form onSubmit={isEdit ? this.updateBook : this.addBook}>
          <div style={styles.formGroup}>
            <label>Book Title</label>
            <input
              type="text"
              name="title"
              value={this.state.singledata.title}
              onChange={this.handleChange}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.formGroup}>
            <label>Author</label>
            <input
              type="text"
              name="author"
              value={this.state.singledata.author}
              onChange={this.handleChange}
              style={styles.input}
              required
            />
          </div>

          <button type="submit" style={styles.saveButton}>
            Save
          </button>
          <button
            type="button"
            style={styles.cancelButton}
            onClick={this.goBackToList}
          >
            Cancel
          </button>
        </form>
      </div>
    );
  }

  render() {
    return (
      <div style={styles.container}>
        {this.state.loading && <p>Loading...</p>}

        {!this.state.loading && this.state.view === "list" && this.renderListView()}
        {!this.state.loading && this.state.view === "add" && this.renderFormView(false)}
        {!this.state.loading && this.state.view === "edit" && this.renderFormView(true)}
      </div>
    );
  }
}

const styles = {
  container: {
    width: "100%",
    minHeight: "100vh",
    paddingTop: "40px",
    fontFamily: "Arial, sans-serif"
  },
  box: {
    width: "60%",
    margin: "0 auto",
    border: "1px solid #2f6db5",
    padding: "20px",
    backgroundColor: "#fff"
  },
  addButton: {
    backgroundColor: "#3b82f6",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    cursor: "pointer",
    marginBottom: "20px",
    borderRadius: "3px"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse"
  },
  th: {
    textAlign: "left",
    borderBottom: "1px solid #999",
    padding: "10px"
  },
  td: {
    padding: "10px",
    borderBottom: "1px solid #ddd"
  },
  editButton: {
    backgroundColor: "#5bc0de",
    color: "#fff",
    border: "none",
    padding: "6px 10px",
    marginRight: "8px",
    cursor: "pointer",
    borderRadius: "3px"
  },
  deleteButton: {
    backgroundColor: "#f0ad4e",
    color: "#fff",
    border: "none",
    padding: "6px 10px",
    cursor: "pointer",
    borderRadius: "3px"
  },
  formGroup: {
    marginBottom: "20px"
  },
  input: {
    width: "100%",
    padding: "10px",
    marginTop: "8px",
    boxSizing: "border-box"
  },
  saveButton: {
    backgroundColor: "#3b82f6",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    marginRight: "8px",
    cursor: "pointer",
    borderRadius: "3px"
  },
  cancelButton: {
    backgroundColor: "#6c757d",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    cursor: "pointer",
    borderRadius: "3px"
  }
};

export default App;