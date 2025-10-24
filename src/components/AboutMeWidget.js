import React, { useState } from 'react';

const AboutMeWidget = () => {
  const [activeTab, setActiveTab] = useState('about');

  const tabContent = {
    about: {
      title: "About Me",
      content: `Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years now. I was born and raised in Albany, NY & have been living in Santa Clara for the past 10 years with my wife Tiffany and my 4 year old twin daughters - Emma and Ella. Both of them are just starting school, so my calendar is usually blocked between 9-10 AM. This is a great time to connect with me if you need anything urgent.

I love working with clients to help them achieve their sales goals and I'm passionate about building long-term relationships. When I'm not working, you can find me spending time with my family or exploring the beautiful California coast.

Feel free to reach out anytime - I'm here to help you succeed!`
    },
    experiences: {
      title: "Experiences",
      content: `Salesforce Sales Representative (3 years)
• Consistently exceeded quarterly targets by 15-20%
• Built and maintained relationships with 50+ enterprise clients
• Led product demonstrations and technical presentations
• Collaborated with cross-functional teams to deliver solutions

Previous Experience:
• Account Manager at TechCorp (2 years)
• Sales Associate at RetailMax (1 year)
• Bachelor's Degree in Business Administration

Key Skills:
• CRM Management
• Lead Generation
• Client Relationship Building
• Product Demonstrations
• Sales Strategy Development`
    },
    recommended: {
      title: "Recommended",
      content: `Based on your profile and interests, here are some recommendations:

Sales Tools & Resources:
• Salesforce Trailhead - Free online learning platform
• HubSpot Academy - Marketing and sales courses
• LinkedIn Learning - Professional development

Networking Opportunities:
• Salesforce User Groups in your area
• Tech meetups and conferences
• Industry webinars and workshops

Books I Recommend:
• "The Challenger Sale" by Matthew Dixon
• "SPIN Selling" by Neil Rackham
• "Never Eat Alone" by Keith Ferrazzi

Connect with me on LinkedIn for more personalized recommendations!`
    }
  };

  return (
    <div className="bg-dark-card rounded-2xl p-6 shadow-2xl border border-dark-border">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-dark-hover rounded-full flex items-center justify-center">
            <span className="text-dark-text-secondary text-sm">?</span>
          </div>
          <div className="w-8 h-8 bg-dark-hover rounded-full flex items-center justify-center">
            <div className="w-4 h-4 grid grid-cols-2 gap-0.5">
              <div className="w-1.5 h-1.5 bg-dark-text-secondary rounded-sm"></div>
              <div className="w-1.5 h-1.5 bg-dark-text-secondary rounded-sm"></div>
              <div className="w-1.5 h-1.5 bg-dark-text-secondary rounded-sm"></div>
              <div className="w-1.5 h-1.5 bg-dark-text-secondary rounded-sm"></div>
            </div>
          </div>
          <h2 className="text-xl font-semibold text-dark-text">About Me</h2>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 mb-6">
        {Object.keys(tabContent).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              activeTab === tab
                ? 'bg-dark-hover text-dark-text border border-dark-border'
                : 'text-dark-text-secondary hover:text-dark-text hover:bg-dark-hover'
            }`}
          >
            {tabContent[tab].title}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="bg-dark-bg rounded-xl p-4 border border-dark-border">
        <div className="max-h-64 overflow-y-auto">
          <p className="text-dark-text-secondary leading-relaxed whitespace-pre-line">
            {tabContent[activeTab].content}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutMeWidget;
