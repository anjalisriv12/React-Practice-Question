import { useState, useEffect } from "react";

const useUserSearch = (users) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredUsers, setFilteredUsers] = useState(users);

  useEffect(() => {
    const result = users.filter((user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase().trim())
    );

    setFilteredUsers(result);
  }, [searchTerm, users]);

  return {
    searchTerm,
    setSearchTerm,
    filteredUsers,
  };
};

export default useUserSearch;
