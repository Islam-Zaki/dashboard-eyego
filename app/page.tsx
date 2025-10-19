"use client";

import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import {
  setUsers,
  sortUsers,
  selectSortBy,
  selectSortDirection,
  selectPaginatedUsers,
  selectUsers as selectAllUsers, // Import selectUsers as selectAllUsers
} from "@/lib/features/users/usersSlice";
import type { User } from "@/lib/features/users/usersSlice";
import { Filter } from "./components/Filter";
import { Pagination } from "./components/Pagination";
import { ChartComponent } from "./components/ChartComponent"; // Import ChartComponent
import { ExportOptions } from "./components/ExportOptions"; // Import ExportOptions
import { useSession, signOut } from "next-auth/react"; // Import useSession and signOut
import { useRouter } from "next/navigation"; // Import useRouter

export default function Home() {
  const { data: session, status } = useSession(); // Get session data
  const router = useRouter();
  const dispatch = useAppDispatch();
  const paginatedUsers = useAppSelector(selectPaginatedUsers); // Renamed to avoid conflict
  const allUsers = useAppSelector(selectAllUsers); // Get all users for the chart
  const sortBy = useAppSelector(selectSortBy);
  const sortDirection = useAppSelector(selectSortDirection);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin"); // Redirect to sign-in page if not authenticated
    }
  }, [status, router]);

  useEffect(() => {
    if (status === "authenticated") { // Only fetch data if authenticated
      async function fetchUsers() {
        try {
          const res = await fetch("/api/users");
          const data = await res.json();
          dispatch(setUsers(data));
        } catch (error) {
          console.error("Error fetching users:", error);
        } finally {
          setLoading(false);
        }
      }

      fetchUsers();
    }
  }, [dispatch, status]);

  const handleSort = (column: keyof User) => {
    dispatch(sortUsers(column));
  };

  if (status === "loading" || loading) return <p className="text-center mt-10">Loading...</p>;
  if (status === "unauthenticated") return null; // Render nothing while redirecting

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">
          User Dashboard
        </h1>
        {session && (
          <button
            onClick={() => signOut()}
            className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600"
          >
            Sign out ({session.user?.name || session.user?.email})
          </button>
        )}
      </div>

      <Filter />
      <ExportOptions users={allUsers} /> {/* Render ExportOptions here */}

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-md">
          <thead className="bg-red-500 border-b text-white">
            <tr>
              <th className="py-3 px-4 text-left cursor-pointer" onClick={() => handleSort('id')}>
                ID {sortBy === 'id' && (sortDirection === 'asc' ? '▲' : '▼')}
              </th>
              <th className="py-3 px-4 text-left cursor-pointer" onClick={() => handleSort('name')}>
                Name {sortBy === 'name' && (sortDirection === 'asc' ? '▲' : '▼')}
              </th>
              <th className="py-3 px-4 text-left cursor-pointer" onClick={() => handleSort('email')}>
                Email {sortBy === 'email' && (sortDirection === 'asc' ? '▲' : '▼')}
              </th>
              <th className="py-3 px-4 text-left cursor-pointer" onClick={() => handleSort('role')}>
                Role {sortBy === 'role' && (sortDirection === 'asc' ? '▲' : '▼')}
              </th>
              <th className="py-3 px-4 text-left cursor-pointer" onClick={() => handleSort('department')}>
                Department {sortBy === 'department' && (sortDirection === 'asc' ? '▲' : '▼')}
              </th>
              <th className="py-3 px-4 text-left cursor-pointer" onClick={() => handleSort('status')}>
                Status {sortBy === 'status' && (sortDirection === 'asc' ? '▲' : '▼')}
              </th>
              <th className="py-3 px-4 text-left cursor-pointer" onClick={() => handleSort('age')}>
                Age {sortBy === 'age' && (sortDirection === 'asc' ? '▲' : '▼')}
              </th>
              <th className="py-3 px-4 text-left cursor-pointer" onClick={() => handleSort('joinDate')}>
                Join Date {sortBy === 'joinDate' && (sortDirection === 'asc' ? '▲' : '▼')}
              </th>
              <th className="py-3 px-4 text-left cursor-pointer" onClick={() => handleSort('country')}>
                Country {sortBy === 'country' && (sortDirection === 'asc' ? '▲' : '▼')}
              </th>
            </tr>
          </thead>
          <tbody>
            {paginatedUsers.map((user) => (
              <tr
                key={user.id}
                className="border-b hover:bg-gray-50 transition-colors"
              >
                <td className="py-2 px-4">{user.id}</td>
                <td className="py-2 px-4">{user.name}</td>
                <td className="py-2 px-4">{user.email}</td>
                <td className="py-2 px-4">{user.role}</td>
                <td className="py-2 px-4">{user.department}</td>
                <td className="py-2 px-4">{user.status}</td>
                <td className="py-2 px-4">{user.age}</td>
                <td className="py-2 px-4">{user.joinDate}</td>
                <td className="py-2 px-4">{user.country}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination />

      <div className="mt-8"> {/* Add margin-top for spacing */}
        <ChartComponent users={allUsers} /> {/* Pass allUsers to the chart */}
      </div>
    </div>
  );
}
