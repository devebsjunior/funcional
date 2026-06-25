type EnumStorageType = "string" | "number";

interface EnumMetadata {
  property: string | symbol;
  type: EnumStorageType;
}

export function Enumerated(type: EnumStorageType = "string"): PropertyDecorator {
  return (target: any, propertyKey: string | symbol) => {
    if (!target.constructor.enums) {
      target.constructor.enums = [] as EnumMetadata[];
    }

    target.constructor.enums.push({
      property: propertyKey,
      type,
    });
  };
}