/**
 * Sequentially executes route middlewares.
 */
function middlewarePipeline(context, middleware, index) {
  const nextMiddleware = middleware[index];

  if (!nextMiddleware) {
    return context.next;
  }

  return (...parameters) => {
    if (parameters.length > 0) {
      context.next(...parameters);
    } else {
      const nextPipeline = middlewarePipeline(context, middleware, index + 1);
      nextMiddleware({ ...context, next: nextPipeline });
    }
  };
}

export default middlewarePipeline;
