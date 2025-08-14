import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar({ title }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary fixed-top">
      <div className="container">
        <Link className="navbar-brand" to="/">{title}</Link>
      </div>
    </nav>
  );
}