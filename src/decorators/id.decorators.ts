const ID_KEY = Symbol("id");

export interface IdMetadata {
  property: string | symbol;
  type: string;
}

export function Id(): PropertyDecorator {
  return (target: any, propertyKey: string | symbol) => {
    if (!target.constructor[ID_KEY]) {
      target.constructor[ID_KEY] = [];
    }

    target.constructor[ID_KEY].push({
      property: propertyKey,
      type: "SERIAL"
    });
  };
}

export function getPrimaryKey(Model: any) {
  return Model[ID_KEY]?.[0];
}