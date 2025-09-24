"use client";

import React from "react";

type ErrorPageProps = {
  error: Error;
};
const Error: React.FC<ErrorPageProps> = ({ error }) => {
  return <div className="text-red-600 text-center mt-10">{error.message}</div>;
};
export default Error;
