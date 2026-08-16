import React from 'react';

function Hero() {
  return (
    <div className="bg-background py-12 px-6">
      <div className="container mx-auto flex flex-col items-center justify-center h-full">
        <h1 className="text-4xl font-bold text-foreground mb-4">
          Build and deploy on the AI Cloud.
        </h1>
        <p className="text-lg text-muted-foreground mb-8">
          Some text here with full content, explaining the benefits of using our AI Agency platform.
        </p>
        <img
          src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1600&q=80&auto=format&fit=crop"
          alt="Hero Image"
          className="w-full h-64 object-cover rounded-lg shadow-md mb-8"
        />
        <button className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md shadow">
          Learn More
        </button>
      </div>
    </div>
  );
}

export default Hero;
