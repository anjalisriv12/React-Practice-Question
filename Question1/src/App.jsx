import SearchBar from "./components/SearchBar";
import UserList from "./components/UserList";
import UserCount from "./components/UserCount";
import useUserSearch from "./hooks/useUserSearch";

function App() {
  const users = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mobile", price: 20000 },
    { id: 3, name: "Tablet", price: 15000 },
    { id: 4, name: "Keyboard", price: 1000 },
    { id: 5, name: "Mouse", price: 500 },
  ];

  const { searchTerm, setSearchTerm, filteredUsers } =
    useUserSearch(users);

  return (
    <div style={{ padding: "20px" }}>
      <h1>User Directory</h1>

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <UserCount count={filteredUsers.length} />

      <UserList users={filteredUsers} />
    </div>
  );
}

export default App;






















