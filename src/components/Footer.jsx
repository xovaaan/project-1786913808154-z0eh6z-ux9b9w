import React from 'react';

function Footer() {
  return (
    <div className="bg-background py-4 px-6">
      <div className="container mx-auto flex flex-col items-center justify-center h-full">
        <p className="text-lg text-muted-foreground mb-4">
          &copy; 2023 AI Agency. All rights reserved.
        </p>
        <button className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md shadow">
          Contact Us
        </button>
      </div>
    </div>
  );
}

export default Footer;
