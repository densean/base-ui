import { Link } from "@tanstack/react-router";
import { AlertCircle } from "lucide-react";
import { Button } from "@mui/material";

export function NoAccess() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <AlertCircle className="h-16 w-16 text-gray-400 mb-4" />
        <h2 className="text-3xl font-semibold text-gray-900 mb-2">
          Access Denied
        </h2>
        <p className="text-gray-600 mb-6">
          The page you're looking for doesn't exist or you don't have permission
          to access it.
        </p>
        <Link to="/">
          <Button variant="contained" color="primary">
            Go Back Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
