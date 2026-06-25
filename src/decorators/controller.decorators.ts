export function Controller(prefix: string): ClassDecorator {
  return (target: any) => {
    target.prefix = prefix;
  };
}

function createRouteDecorator(method: string) {
  return (path: string): MethodDecorator => {
    return (target: any, key: string | symbol) => {
      if (!target.constructor.routes) {
        target.constructor.routes = [];
      }

      target.constructor.routes.push({
        method,
        path,
        handler: key,
      });
    };
  };
}
 
export const Get = createRouteDecorator("get");
export const Post = createRouteDecorator("post");

export function registerController(app: any, ControllerClass: any) {
  const instance = new ControllerClass();
  const prefix = ControllerClass.prefix || "";
  const routes = ControllerClass.routes || [];

  routes.forEach((route: any) => {
    app[route.method](
      prefix + route.path,
      (req: any, res: any) => instance[route.handler](req, res)
    );
  });
}