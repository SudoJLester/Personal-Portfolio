import { useEffect, useRef } from "react";

// Logs mounts, updates, and unmounts so route activity is easy to follow in DevTools.
function withLogger(WrappedComponent, name) {
  function LoggedComponent(props) {
    const renderCount = useRef(0);

    useEffect(() => {
      console.info(`[${name}] mounted`);
      return () => console.info(`[${name}] unmounted`);
    }, []);

    useEffect(() => {
      renderCount.current += 1;
      if (renderCount.current > 1) console.info(`[${name}] updated (render ${renderCount.current})`);
    });

    return <WrappedComponent {...props} />;
  }

  LoggedComponent.displayName = `withLogger(${name})`;
  return LoggedComponent;
}

export default withLogger;
