type RelationType = "OneToOne" | "OneToMany" | "ManyToMany";

interface RelationMetadata {
  type: RelationType;
  property: string | symbol;
  target: any;
  options?: any;
}

function createRelationDecorator(type: RelationType) {
  return (targetEntity: () => any, options?: any): PropertyDecorator => {
    return (target: any, propertyKey: string | symbol) => {
      if (!target.constructor.relations) {
        target.constructor.relations = [] as RelationMetadata[];
      }

      target.constructor.relations.push({
        type,
        property: propertyKey,
        target: targetEntity(),  
        options,
      });
    };
  };
}

export const OneToOne = createRelationDecorator("OneToOne");
export const OneToMany = createRelationDecorator("OneToMany");
export const ManyToMany = createRelationDecorator("ManyToMany");