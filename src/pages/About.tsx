import React from 'react';
import { Award, Users, Target, Heart } from 'lucide-react';
import { COMPANY_NAME, TEAM } from '../lib/constants';

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">About {COMPANY_NAME}</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Leading the way in laboratory equipment and chemical supply across India with 
          over a decade of excellence and innovation.
        </p>
      </div>

      {/* Mission & Vision */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        <div className="bg-white p-8 rounded-lg shadow-md">
          <Target className="h-12 w-12 text-blue-600 mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
          <p className="text-gray-600">
            To provide high-quality laboratory equipment and chemicals that enable 
            scientific research and industrial innovation across India, while maintaining 
            the highest standards of safety and reliability.
          </p>
        </div>
        
        <div className="bg-white p-8 rounded-lg shadow-md">
          <Heart className="h-12 w-12 text-blue-600 mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h2>
          <p className="text-gray-600">
            To be the most trusted partner for research institutions and industries, 
            contributing to India's scientific advancement through superior products 
            and exceptional service.
          </p>
        </div>
      </div>

      {/* Values */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Our Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <Award className="h-16 w-16 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Quality Excellence</h3>
            <p className="text-gray-600">
              We maintain ISO 9001:2015 certification and ensure every product 
              meets international quality standards.
            </p>
          </div>
          
          <div className="text-center">
            <Users className="h-16 w-16 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Customer Focus</h3>
            <p className="text-gray-600">
              Our customers' success is our priority. We provide personalized 
              solutions and exceptional support.
            </p>
          </div>
          
          <div className="text-center">
            <Heart className="h-16 w-16 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Integrity</h3>
            <p className="text-gray-600">
              We conduct business with honesty, transparency, and ethical 
              practices in all our interactions.
            </p>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Our Leadership Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {TEAM.map((member) => (
            <div key={member.id} className="text-center">
              <img
                src={member.image_url}
                alt={member.name}
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="text-lg font-semibold text-gray-900">{member.name}</h3>
              <p className="text-blue-600">{member.role}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Company Stats */}
      <div className="bg-blue-600 text-white rounded-lg p-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold mb-2">10+</div>
            <div className="text-blue-100">Years of Experience</div>
          </div>
          <div>
            <div className="text-3xl font-bold mb-2">500+</div>
            <div className="text-blue-100">Happy Customers</div>
          </div>
          <div>
            <div className="text-3xl font-bold mb-2">5000+</div>
            <div className="text-blue-100">Products Available</div>
          </div>
          <div>
            <div className="text-3xl font-bold mb-2">4</div>
            <div className="text-blue-100">Cities Served</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;