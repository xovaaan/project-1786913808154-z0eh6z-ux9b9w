import React from 'react';

function Testimonials() {
  return (
    <div className="bg-background py-12 px-6">
      <div className="container mx-auto flex flex-col items-center justify-center h-full">
        <h1 className="text-3xl font-bold text-foreground mb-8">
          What our customers say about us.
        </h1>
        <div className="grid gap-6 sm:grid-cols-1 lg:grid-cols-2">
          <div className="bg-card shadow-md p-6">
            <p className="text-lg text-muted-foreground mb-4">
              Some text here with full content, explaining the benefits of using our AI Agency platform.
            </p>
            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1600&q=80&auto=format&fit=crop"
              alt="Testimonial Image"
              className="w-full h-32 object-cover rounded-lg shadow-md mb-4"
            />
          </div>
          <div className="bg-card shadow-md p-6">
            <p className="text-lg text-muted-foreground mb-4">
              Some text here with full content, explaining the benefits of using our AI Agency platform.
            </p>
            <img
              src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=1600&q=80&auto=format&fit=crop"
              alt="Testimonial Image"
              className="w-full h-32 object-cover rounded-lg shadow-md mb-4"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Testimonials;
