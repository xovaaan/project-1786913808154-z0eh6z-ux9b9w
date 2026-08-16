import React from 'react';

function Features() {
  return (
    <div className="bg-background py-12 px-6">
      <div className="container mx-auto flex flex-col items-center justify-center h-full">
        <h1 className="text-3xl font-bold text-foreground mb-8">
          Features of our AI Agency platform.
        </h1>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="bg-card shadow-md p-6">
            <h2 className="text-2xl font-bold text-card-foreground mb-4">
              Feature 1
            </h2>
            <p className="text-lg text-muted-foreground mb-4">
              Some text here with full content, explaining the benefits of this feature.
            </p>
            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1600&q=80&auto=format&fit=crop"
              alt="Feature Image"
              className="w-full h-32 object-cover rounded-lg shadow-md mb-4"
            />
          </div>
          <div className="bg-card shadow-md p-6">
            <h2 className="text-2xl font-bold text-card-foreground mb-4">
              Feature 2
            </h2>
            <p className="text-lg text-muted-foreground mb-4">
              Some text here with full content, explaining the benefits of this feature.
            </p>
            <img
              src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=1600&q=80&auto=format&fit=crop"
              alt="Feature Image"
              className="w-full h-32 object-cover rounded-lg shadow-md mb-4"
            />
          </div>
          <div className="bg-card shadow-md p-6">
            <h2 className="text-2xl font-bold text-card-foreground mb-4">
              Feature 3
            </h2>
            <p className="text-lg text-muted-foreground mb-4">
              Some text here with full content, explaining the benefits of this feature.
            </p>
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&q=80&auto=format&fit=crop"
              alt="Feature Image"
              className="w-full h-32 object-cover rounded-lg shadow-md mb-4"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Features;
