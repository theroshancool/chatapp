'use client';

import { Doc } from "@/convex/_generated/dataModel";
import { useUserSearch } from "@/hooks/useUserSearch";
import { cn } from "@/lib/utils";
import { useUser } from "@clerk/nextjs";
import { Search, X, User2Icon } from "lucide-react";
import InlineSpinner from "@/components/InlineSpinner";
// import { SearchResults } from "stream-chat-react";

function UserSearch({
  onSelectUser,
  placeholder = "Search user by name or email",
  className,
}: {
  onSelectUser: (user: Doc<"users">) => void;
  placeholder?: string;
  className?: string;
}) {

  const { searchTerm, setSearchTerm, searchResult, isLoading } =
    useUserSearch();

  const { user } = useUser();

  // Filter out the current logged-in user from search result

  const filteredResults = searchResult?.filter(
  (u) => u.userId !== user?.id
) ?? [];

  const handleSelectUser = (user: (typeof SearchResults)[0]) => {
    onSelectUser?.(user);
    setSearchTerm("");
  };

  const clearSearch = () => {
    setSearchTerm("");
  };

  return (
    <div className={cn("w-full max-w-2xl mx-auto", className)}>

      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

        <input
          type="text"
          placeholder={placeholder}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10 pr-10 h-12 text-base w-full border rounded-md"
        />

        {searchTerm && (
          <button
            onClick={clearSearch}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Search Results */}
      {searchTerm.trim() && (
        <div className="mt-2 bg-card border border-border rounded-lg shadow-lg max-h-96 overflow-y-auto">

          {isLoading ? (
            <div className="p-4 text-center text-muted-foreground">
              <div className="flex items-center justify-center space-x-2">
                <InlineSpinner size="sm" />
                <span>Searching...</span>
              </div>
            </div>
          ) : filteredResults.length === 0 ? (
            <div className="p-4 text-center text-muted-foreground">
              <User2Icon className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p>No users found matching "{searchTerm}"</p>
            </div>
          ) : (
            filteredResults.map((user) => (
              <div
                key={user._id}
                onClick={() => handleSelectUser(user)}
                className="p-3 hover:bg-muted cursor-pointer border-b last:border-none"
              >
                <p className="font-medium">{user.name}</p>
                <p className="text-sm text-muted-foreground">
                  {user.email}
                </p>
              </div>
            ))
          )}

        </div>
      )}
    </div>
  );
}

export default UserSearch;