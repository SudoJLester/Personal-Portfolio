import React, { useEffect } from "react";

const withLogger = (WrappedComponent, componentName) => {
  return function LoggedComponent(props) {
    useEffect(() => {
      console.log(`[Logger] ${componentName} rendered`);
    }, []);

    return <WrappedComponent {...props} />;
  };
};

export default withLogger;