import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full py-8 text-center bg-zinc-950 text-white mt-auto border-t border-white/10">
      <p>&copy; {new Date().getFullYear()} POF Rental. All rights reserved.</p>
    </footer>
  );
}
