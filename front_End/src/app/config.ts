export const SERVER_PORT = '3000'; // Default port value

export function getServerBaseUrl(): string {
  const hostname = window.location.hostname;
  const protocol = window.location.protocol;
  const port = SERVER_PORT;

  return `${protocol}//${hostname}:${port}`;
}

/**
 *  @abstract: Indicates that a class, method, or function is abstract and must be implemented by subclasses or extended by other functions.

    @access: Specifies the access level of a class member or function, such as @access public or @access private.

    @alias: Provides an alternative name for a function, class, or namespace.

    @augments or @extends: Specifies the superclass or parent class that a class extends.

    @callback: Documents a callback function, its parameters, and the data it receives.

    @class or @constructor: Marks a constructor function as a class.

    @constant or @const: Documents a constant variable.

    @default: Specifies the default value for a function parameter.

    @deprecated: Indicates that a function, class, or method is deprecated and should not be used.

    @description: Provides a description of a function, class, or method.

    @enum: Documents an enumeration type.

    @example: Provides code examples demonstrating how to use a function or class.

    @exports: Indicates that a module exports a particular object or function.

    @external: Specifies that an identifier is defined outside the current file or module.

    @function: Marks a function definition.

    @ignore: Instructs the documentation generator to ignore a specific code element.

    @implements: Documents that a class implements an interface.

    @inheritdoc: Inherit documentation from the parent class or overridden method.

    @inner: Marks a class or member as an inner member of another class.

    @license: Specifies the license under which the code is distributed.

    @link: Creates a link to an external resource or documentation.

    @memberof: Indicates the parent namespace or class for a member or method.

    @mixes: Documents that a class mixes in the behavior of another class.

    @module: Documents a module or file.

    @name: Specifies an alternative name for a function, class, or member.

    @namespace: Documents a namespace.

    @override: Indicates that a method overrides a method from the parent class.

    @param: Documents a function parameter.

    @private: Marks a class, method, or member as private.

    @property: Documents an object property.

    @protected: Marks a class or member as protected.

    @public: Marks a class or member as public.

    @readonly: Indicates that a property is read-only.

    @requires: Documents dependencies required by a module or function.

    @returns or @return: Documents the return value of a function or method.

    @see: Provides references or links to related documentation or external resources.

    @since: Indicates the version of the software in which the function, class, or member was introduced.

    @static: Marks a method or property as static.

    @summary: Provides a brief summary of the code element.

    @template: Documents a generic template type.

    @this: Documents the meaning of the "this" keyword within a function or method.

    @throws or @exception: Documents exceptions that a function or method may throw.

    @todo: Flags code that needs to be implemented or completed in the future.

    @tutorial: Provides a link to a tutorial or related documentation.

    @type: Specifies the data type of a variable or function return value.

    @typedef: Defines a custom type or data structure.

    @version: Specifies the version of the code element.
    */