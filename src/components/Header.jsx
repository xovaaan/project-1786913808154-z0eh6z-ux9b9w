import React from 'react';

function Header() {
  return (
    <div className="bg-white py-4 px-6 shadow-md sticky top-0 z-10">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold text-primary">AI Agency</h1>
        <button className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md shadow">
          Get Started
        </button>
      </div>
    </div>
  );
}

export default Header;
