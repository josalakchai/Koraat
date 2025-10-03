import React from 'react'

export default function SuccessPage({ searchParams }) {
  return (
    <div className="max-w-2xl mx-auto py-10">
      <h1 className="text-4xl font-extrabold text-center mb-8">Contact</h1>

      <div className="bg-white p-6 rounded-lg shadow">
        <a href="/contact" className="text-black underline">Go back</a>

        <h2 className="text-2xl font-bold mt-4">Your message has been sent</h2>

        <p className="mt-6"><strong>Name:</strong> {searchParams.name}</p>
        <p className="mt-2"><strong>Email:</strong> {searchParams.email}</p>
        <p className="mt-2"><strong>Message:</strong> {searchParams.message}</p>
        <p className="mt-2"><strong>Consent:</strong> {searchParams.consent === "yes" ? "Yes" : "No"}</p>
      </div>
    </div>
  );
}

