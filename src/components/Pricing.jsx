import React from 'react';

function Pricing() {
  return (
    <div className="bg-background py-12 px-6">
      <div className="container mx-auto flex flex-col items-center justify-center h-full">
        <h1 className="text-3xl font-bold text-foreground mb-8">
          Pricing plans for our AI Agency platform.
        </h1>
        <div className="grid gap-6 sm:grid-cols-1 lg:grid-cols-3">
          <div className="bg-card shadow-md p-6">
            <h2 className="text-2xl font-bold text-card-foreground mb-4">
              Basic
            </h2>
            <p className="text-lg text-muted-foreground mb-4">
              Some text here with full content, explaining the benefits of this plan.
            </p>
            <button className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md shadow">
              Sign Up
            </button>
          </div>
          <div className="bg-card shadow-md p-6">
            <h2 className="text-2xl font-bold text-card-foreground mb-4">
              Pro
            </h2>
            <p className="text-lg text-muted-foreground mb-4">
              Some text here with full content, explaining the benefits of this plan.
            </p>
            <button className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md shadow">
              Sign Up
            </button>
          </div>
          <div className="bg-card shadow-md p-6">
            <h2 className="text-2xl font-bold text-card-foreground mb-4">
              Enterprise
            </h2>
            <p className="text-lg text-muted-foreground mb-4">
              Some text here with full content, explaining the benefits of this plan.
            </p>
            <button className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md shadow">
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
