var RUNTIME_PUBLIC_PATH = "server/chunks/ssr/[turbopack]_runtime.js";
var RELATIVE_ROOT_PATH = "..";
var ASSET_PREFIX = "/_next/";
// Apply forwarded globals from workerData if running in a worker thread
if (typeof require !== 'undefined') {
    try {
        var { workerData } = require('worker_threads');
        if (workerData?.__turbopack_globals__) {
            Object.assign(globalThis, workerData.__turbopack_globals__);
            // Remove internal data so it's not visible to user code
            delete workerData.__turbopack_globals__;
        }
    } catch (_) {
        // Not in a worker thread context, ignore
    }
}
/**
 * This file contains runtime types and functions that are shared between all
 * TurboPack ECMAScript runtimes.
 *
 * It will be prepended to the runtime code of each runtime.
 */ /* eslint-disable @typescript-eslint/no-unused-vars */ /// <reference path="./runtime-types.d.ts" />
/// <reference path="./async-module.ts" />
/**
 * Describes why a module was instantiated.
 * Shared between browser and Node.js runtimes.
 */ var SourceType = /*#__PURE__*/ function(SourceType) {
    /**
   * The module was instantiated because it was included in an evaluated chunk's
   * runtime.
   * SourceData is a ChunkPath.
   */ SourceType[SourceType["Runtime"] = 0] = "Runtime";
    /**
   * The module was instantiated because a parent module imported it.
   * SourceData is a ModuleId.
   */ SourceType[SourceType["Parent"] = 1] = "Parent";
    /**
   * The module was instantiated because it was included in a chunk's hot module
   * update.
   * SourceData is an array of ModuleIds or undefined.
   */ SourceType[SourceType["Update"] = 2] = "Update";
    return SourceType;
}(SourceType || {});
/**
 * Flag indicating which module object type to create when a module is merged. Set to `true`
 * by each runtime that uses ModuleWithDirection (browser dev-base.ts, nodejs dev-base.ts,
 * nodejs build-base.ts). Browser production (build-base.ts) leaves it as `false` since it
 * uses plain Module objects.
 */ let createModuleWithDirectionFlag = false;
const REEXPORTED_OBJECTS = new WeakMap();
/**
 * Constructs the `__turbopack_context__` object for a module.
 */ function Context(module, exports) {
    this.m = module;
    // We need to store this here instead of accessing it from the module object to:
    // 1. Make it available to factories directly, since we rewrite `this` to
    //    `__turbopack_context__.e` in CJS modules.
    // 2. Support async modules which rewrite `module.exports` to a promise, so we
    //    can still access the original exports object from functions like
    //    `esmExport`
    // Ideally we could find a new approach for async modules and drop this property altogether.
    this.e = exports;
}
const contextPrototype = Context.prototype;
const hasOwnProperty = Object.prototype.hasOwnProperty;
const toStringTag = typeof Symbol !== 'undefined' && Symbol.toStringTag;
function defineProp(obj, name, options) {
    if (!hasOwnProperty.call(obj, name)) Object.defineProperty(obj, name, options);
}
function getOverwrittenModule(moduleCache, id) {
    let module = moduleCache.get(id);
    if (module === undefined) {
        if (createModuleWithDirectionFlag) {
            // set in development modes for hmr support
            module = createModuleWithDirection(id);
        } else {
            module = createModuleObject(id);
        }
        moduleCache.set(id, module);
    }
    return module;
}
/**
 * Creates the module object. Only done here to ensure all module objects have the same shape.
 */ function createModuleObject(id) {
    return {
        exports: {},
        error: undefined,
        id,
        namespaceObject: undefined
    };
}
function createModuleWithDirection(id) {
    return {
        exports: {},
        error: undefined,
        id,
        namespaceObject: undefined,
        parents: [],
        children: []
    };
}
const BindingTag_Value = 0;
/**
 * Terminates a module's group of entries in an {@link EsmReexports} list.
 */ const REEXPORT_GROUP_END = 0;
/**
 * Adds the getters to the exports object.
 */ function esm(exports, bindings, dynamic) {
    defineProp(exports, '__esModule', {
        value: true
    });
    if (toStringTag) defineProp(exports, toStringTag, {
        value: 'Module'
    });
    let i = 0;
    while(i < bindings.length){
        const propName = bindings[i++];
        const tagOrFunction = bindings[i++];
        if (typeof tagOrFunction === 'number') {
            if (tagOrFunction === BindingTag_Value) {
                defineProp(exports, propName, {
                    value: bindings[i++],
                    enumerable: true,
                    writable: false
                });
            } else {
                throw new Error(`unexpected tag: ${tagOrFunction}`);
            }
        } else {
            const getterFn = tagOrFunction;
            if (typeof bindings[i] === 'function') {
                const setterFn = bindings[i++];
                defineProp(exports, propName, {
                    get: getterFn,
                    set: setterFn,
                    enumerable: true
                });
            } else {
                defineProp(exports, propName, {
                    get: getterFn,
                    enumerable: true
                });
            }
        }
    }
    // The properties defined above are already non-configurable and
    // non-writable, so the namespace's existing exports are effectively
    // immutable. Sealing additionally makes the object non-extensible, matching
    // real ESM-namespace semantics. Modules with dynamic re-exports
    // (`export *` from a CommonJS module) must stay extensible so the dynamic
    // export proxy can surface keys discovered at runtime, so skip the seal for
    // them.
    if (!dynamic) Object.seal(exports);
}
/**
 * Makes the module an ESM with exports
 */ function esmExport(bindings, id, dynamic) {
    let module;
    let exports;
    if (id != null) {
        module = getOverwrittenModule(this.c, id);
        exports = module.exports;
    } else {
        module = this.m;
        exports = this.e;
    }
    module.namespaceObject = exports;
    esm(exports, bindings, dynamic);
}
contextPrototype.s = esmExport;
/**
 * Registers re-exports that all forward to properties of other modules.
 *
 * This is a compact spelling of the pattern
 *
 * ```js
 * var ns = context.i(moduleId)
 * context.s([exportName, () => ns[importedName], ...])
 * ```
 *
 * The list is a flat sequence of groups. Each group starts with the source the exports come from,
 * followed by that group's entries, and is terminated by the `0` sentinel (or the end of the list).
 *
 * The group head is either a **module id**, which is instantiated here:
 *
 * ```js
 * context.S([
 *   76061, 'default', 'f', 'named', 'A', 0,
 *   29842, 'otherModule', 'f',
 * ])
 * ```
 *
 * or the **namespace value** of a module that has already been imported, which is used directly:
 *
 * ```js
 * var ns1 = context.i(76061)
 * context.S([ns1, 'default', 'f', 'named', 'A'])
 * ```
 *
 * The producer picks the namespace form when it has generated the import anyway -- because some
 * later import must not be reordered past it -- so nothing is instantiated twice. The two are told
 * apart by type: a module id is always a string or number. A CommonJS function export produces a
 * callable namespace value, so namespace heads can be functions as well as objects.
 *
 * Entries are `exportName, importedName` pairs, except when a group holds exactly one string. That
 * string is then a comma-joined list of the same pairs, which saves the repeated quoting:
 *
 * ```js
 * context.S([
 *   76061, 'default,f,named,A', 0,
 *   29842, 'otherModule,f',
 * ])
 * ```
 *
 * The producer picks that spelling independently for each group whose names contain no commas,
 * since that group's names are recovered by splitting on them.
 *
 * Groups whose head is a module id are instantiated in list order, at the point where the call
 * appears, so the producer must not merge such a group across an import of another module. The
 * destination reuses a source data value or getter descriptor when one exists, falling back to a
 * wrapper getter for dynamic/proxy/inherited properties.
 *
 * `id` names the module the exports belong to when this module was merged into a scope-hoisting
 * group, exactly as it does for {@link EsmExport}.
 *
 * Only the source descriptor's payload (value or getter) is reused. {@link esm} still defines a
 * fresh enumerable, non-configurable destination property, and no source setter is ever forwarded.
 */ function esmReexport(list, id) {
    const bindings = [];
    let i = 0;
    while(i < list.length){
        const head = list[i++];
        const start = i;
        while(i < list.length && list[i] !== REEXPORT_GROUP_END)i++;
        const end = i;
        // Skip the sentinel, if this group was terminated by one rather than by the end of the list.
        i++;
        // Module ids are always strings or numbers. Other values are already-imported namespaces;
        // notably, interop with a CommonJS function export produces a callable namespace function.
        // `esmImport` may return a promise for an async module, but re-exports of async modules keep
        // going through `context.s`, so the producer never routes them here and this stays synchronous.
        const namespace = typeof head === 'string' || typeof head === 'number' ? esmImport.call(this, head) : head;
        if (end - start === 1) {
            const pairs = list[start].split(',');
            for(let j = 0; j < pairs.length; j += 2){
                appendReexportBinding(bindings, pairs[j], namespace, pairs[j + 1]);
            }
        } else {
            for(let j = start; j < end; j += 2){
                appendReexportBinding(bindings, list[j], namespace, list[j + 1]);
            }
        }
    }
    esmExport.call(this, bindings, id);
}
contextPrototype.S = esmReexport;
function appendReexportBinding(bindings, exportedName, namespace, importedName) {
    const descriptor = Reflect.getOwnPropertyDescriptor(namespace, importedName);
    if (descriptor) {
        if ('value' in descriptor) {
            // Code generation only routes immutable imported bindings through this helper, so a data
            // descriptor is a constant export and can be captured once.
            bindings.push(exportedName, BindingTag_Value, descriptor.value);
            return;
        }
        if (descriptor.get) {
            // Accessors remain live by reusing the source getter. `esmReexport` is only called by
            // generated code: every group head is either produced by
            // `this.i` or is the namespace variable from a generated `this.i` call. Every getter on such
            // a namespace is receiver-independent: ESM bindings are compiler-generated arrow functions,
            // and the CommonJS/dynamic-namespace paths create arrows in `createGetter` and
            // `getOwnPropertyDescriptor`. The destination can therefore reuse the exact function instead
            // of allocating another wrapper getter.
            bindings.push(exportedName, descriptor.get);
            return;
        }
    }
    // Dynamic/proxy/inherited CommonJS edge cases may not expose a usable own descriptor.
    bindings.push(exportedName, ()=>namespace[importedName]);
}
function ensureDynamicExports(module, exports) {
    let reexportedObjects = REEXPORTED_OBJECTS.get(module);
    if (!reexportedObjects) {
        REEXPORTED_OBJECTS.set(module, reexportedObjects = []);
        // Returns the re-exported object that provides `prop` as an own property,
        // or `undefined` if none does. The traps share this logic so they always
        // agree on which keys are synthesized from `reexportedObjects`. `default`
        // is never re-exported by `export *`, so it is never synthesized.
        const reexportOwning = (prop)=>{
            if (prop !== 'default') {
                for (const obj of reexportedObjects){
                    if (hasOwnProperty.call(obj, prop)) return obj;
                }
            }
            return undefined;
        };
        // Modules with dynamic re-exports are not sealed by `esm()`, so the
        // target beneath the namespace stays extensible. That is what lets the
        // `ownKeys` and `getOwnPropertyDescriptor` traps legally report keys that
        // exist on `reexportedObjects` but not on the target itself.
        module.exports = module.namespaceObject = new Proxy(exports, {
            get (target, prop) {
                if (hasOwnProperty.call(target, prop) || prop === 'default' || prop === '__esModule') {
                    return Reflect.get(target, prop);
                }
                const obj = reexportOwning(prop);
                return obj && Reflect.get(obj, prop);
            },
            // The namespace is read-only, like a real esm namespace object. The
            // re-exported modules can still mutate their own exports (exposed live
            // via `get`), but mutating the namespace itself is rejected. Refusing
            // here, rather than forwarding to the extensible target, also prevents an
            // assignment/definition from shadowing a dynamic re-export. It also
            // prevents delete from removing a static export.
            set () {
                return false;
            },
            defineProperty () {
                return false;
            },
            deleteProperty () {
                return false;
            },
            // The `has` trap ensures that `'exportName' in starImports` will reflect
            // the truth of whether a key is exported.
            has (target, prop) {
                if (Reflect.has(target, prop)) return true;
                if (prop === 'default' || prop === '__esModule') return false;
                return reexportOwning(prop) !== undefined;
            },
            // ownKeys and getOwnPropertyDescriptor together make the keys enumerable.
            // If a value is returned from `ownKeys` but its property descriptor is
            // not enumerable, it will not be visible to iterator methods.
            // Collectively, they allow code like the following:
            //
            // ```
            // // module.js re-exports dynamic CJS exports
            // export * from './legacyModule.cjs'
            //
            // // from another JS file, reference the re-exported dynamic values
            // import * as Namespace from './module.js'
            // Object.keys(Namespace)
            // ```
            ownKeys (target) {
                const keys = Reflect.ownKeys(target);
                for (const obj of reexportedObjects){
                    for (const key of Reflect.ownKeys(obj)){
                        if (key !== 'default' && !keys.includes(key)) keys.push(key);
                    }
                }
                return keys;
            },
            getOwnPropertyDescriptor (target, prop) {
                const own = Reflect.getOwnPropertyDescriptor(target, prop);
                if (own || prop === 'default' || prop === '__esModule') return own;
                const obj = reexportOwning(prop);
                if (obj) {
                    // Synthetic keys don't exist on the target, so they MUST be
                    // reported as configurable. However the set/delete traps above will
                    // prevent them from actually being changed
                    return {
                        enumerable: true,
                        configurable: true,
                        get: ()=>Reflect.get(obj, prop)
                    };
                }
                return undefined;
            }
        });
    }
    return reexportedObjects;
}
/**
 * Dynamically exports properties from an object
 */ function dynamicExport(object, id) {
    let module;
    let exports;
    if (id != null) {
        module = getOverwrittenModule(this.c, id);
        exports = module.exports;
    } else {
        module = this.m;
        exports = this.e;
    }
    const reexportedObjects = ensureDynamicExports(module, exports);
    if (typeof object === 'object' && object !== null) {
        reexportedObjects.push(object);
    }
}
contextPrototype.j = dynamicExport;
function exportValue(value, id) {
    let module;
    if (id != null) {
        module = getOverwrittenModule(this.c, id);
    } else {
        module = this.m;
    }
    module.exports = value;
}
contextPrototype.v = exportValue;
function exportNamespace(namespace, id) {
    let module;
    if (id != null) {
        module = getOverwrittenModule(this.c, id);
    } else {
        module = this.m;
    }
    module.exports = module.namespaceObject = namespace;
}
contextPrototype.n = exportNamespace;
function createGetter(obj, key) {
    return ()=>obj[key];
}
/**
 * @returns prototype of the object
 */ const getProto = Object.getPrototypeOf ? (obj)=>Object.getPrototypeOf(obj) : (obj)=>obj.__proto__;
/** Prototypes that are not expanded for exports */ const LEAF_PROTOTYPES = [
    null,
    getProto({}),
    getProto([]),
    getProto(getProto)
];
/**
 * @param raw
 * @param ns
 * @param allowExportDefault
 *   * `false`: will have the raw module as default export
 *   * `true`: will have the default property as default export
 */ function interopEsm(raw, ns, allowExportDefault) {
    const bindings = [];
    let defaultLocation = -1;
    for(let current = raw; (typeof current === 'object' || typeof current === 'function') && !LEAF_PROTOTYPES.includes(current); current = getProto(current)){
        for (const key of Object.getOwnPropertyNames(current)){
            bindings.push(key, createGetter(raw, key));
            if (defaultLocation === -1 && key === 'default') {
                defaultLocation = bindings.length - 1;
            }
        }
    }
    // this is not really correct
    // we should set the `default` getter if the imported module is a `.cjs file`
    if (!(allowExportDefault && defaultLocation >= 0)) {
        // Replace the binding with one for the namespace itself in order to preserve iteration order.
        if (defaultLocation >= 0) {
            // Replace the getter with the value
            bindings.splice(defaultLocation, 1, BindingTag_Value, raw);
        } else {
            bindings.push('default', BindingTag_Value, raw);
        }
    }
    esm(ns, bindings);
    return ns;
}
function createNS(raw) {
    if (typeof raw === 'function') {
        return function(...args) {
            return raw.apply(this, args);
        };
    } else {
        return Object.create(null);
    }
}
function esmImport(id) {
    const module = getOrInstantiateModuleFromParent(id, this.m);
    // any ES module has to have `module.namespaceObject` defined.
    if (module.namespaceObject) return module.namespaceObject;
    // only ESM can be an async module, so we don't need to worry about exports being a promise here.
    const raw = module.exports;
    return module.namespaceObject = interopEsm(raw, createNS(raw), raw && raw.__esModule);
}
contextPrototype.i = esmImport;
function asyncLoader(moduleId) {
    const loader = this.r(moduleId);
    return loader(esmImport.bind(this));
}
contextPrototype.A = asyncLoader;
// Add a simple runtime require so that environments without one can still pass
// `typeof require` CommonJS checks so that exports are correctly registered.
const runtimeRequire = // @ts-ignore
typeof require === 'function' ? require : function require1() {
    throw new Error('Unexpected use of runtime require');
};
contextPrototype.t = runtimeRequire;
function commonJsRequire(id) {
    return getOrInstantiateModuleFromParent(id, this.m).exports;
}
contextPrototype.r = commonJsRequire;
/**
 * Remove fragments and query parameters since they are never part of the context map keys
 *
 * This matches how we parse patterns at resolving time.  Arguably we should only do this for
 * strings passed to `import` but the resolve does it for `import` and `require` and so we do
 * here as well.
 */ function parseRequest(request) {
    // Per the URI spec fragments can contain `?` characters, so we should trim it off first
    // https://datatracker.ietf.org/doc/html/rfc3986#section-3.5
    const hashIndex = request.indexOf('#');
    if (hashIndex !== -1) {
        request = request.substring(0, hashIndex);
    }
    const queryIndex = request.indexOf('?');
    if (queryIndex !== -1) {
        request = request.substring(0, queryIndex);
    }
    return request;
}
/**
 * `require.context` and require/import expression runtime.
 */ function moduleContext(map) {
    function moduleContext(id) {
        id = parseRequest(id);
        if (hasOwnProperty.call(map, id)) {
            return map[id].module();
        }
        const e = new Error(`Cannot find module '${id}'`);
        e.code = 'MODULE_NOT_FOUND';
        throw e;
    }
    moduleContext.keys = ()=>{
        return Object.keys(map);
    };
    moduleContext.resolve = (id)=>{
        id = parseRequest(id);
        if (hasOwnProperty.call(map, id)) {
            return map[id].id();
        }
        const e = new Error(`Cannot find module '${id}'`);
        e.code = 'MODULE_NOT_FOUND';
        throw e;
    };
    moduleContext.import = async (id)=>{
        return await moduleContext(id);
    };
    return moduleContext;
}
contextPrototype.f = moduleContext;
/**
 * Returns the path of a chunk defined by its data.
 */ function getChunkPath(chunkData) {
    return typeof chunkData === 'string' ? chunkData : chunkData.path;
}
// Load the CompressedmoduleFactories of a chunk into the `moduleFactories` Map.
// The CompressedModuleFactories format is
// - 1 or more module ids
// - a module factory function
// So walking this is a little complex but the flat structure is also fast to
// traverse, we can use `typeof` operators to distinguish the two cases.
function installCompressedModuleFactories(chunkModules, offset, moduleFactories, newModuleId) {
    let i = offset;
    while(i < chunkModules.length){
        let end = i + 1;
        // Find our factory function
        while(end < chunkModules.length && typeof chunkModules[end] !== 'function'){
            end++;
        }
        if (end === chunkModules.length) {
            throw new Error('malformed chunk format, expected a factory function');
        }
        // Install the factory for each module ID that doesn't already have one.
        // When some IDs in this group already have a factory, reuse that existing
        // group factory for the missing IDs to keep all IDs in the group consistent.
        // Otherwise, install the factory from this chunk.
        const moduleFactoryFn = chunkModules[end];
        let existingGroupFactory = undefined;
        for(let j = i; j < end; j++){
            const id = chunkModules[j];
            const existingFactory = moduleFactories.get(id);
            if (existingFactory) {
                existingGroupFactory = existingFactory;
                break;
            }
        }
        const factoryToInstall = existingGroupFactory ?? moduleFactoryFn;
        let didInstallFactory = false;
        for(let j = i; j < end; j++){
            const id = chunkModules[j];
            if (!moduleFactories.has(id)) {
                if (!didInstallFactory) {
                    if (factoryToInstall === moduleFactoryFn) {
                        applyModuleFactoryName(moduleFactoryFn);
                    }
                    didInstallFactory = true;
                }
                moduleFactories.set(id, factoryToInstall);
                newModuleId?.(id);
            }
        }
        i = end + 1; // end is pointing at the last factory advance to the next id or the end of the array.
    }
}
/**
 * A pseudo "fake" URL object to resolve to its relative path.
 *
 * When UrlRewriteBehavior is set to relative, calls to the `new URL()` will construct url without base using this
 * runtime function to generate context-agnostic urls between different rendering context, i.e ssr / client to avoid
 * hydration mismatch.
 *
 * This is based on webpack's existing implementation:
 * https://github.com/webpack/webpack/blob/87660921808566ef3b8796f8df61bd79fc026108/lib/runtime/RelativeUrlRuntimeModule.js
 */ const relativeURL = function relativeURL(inputUrl) {
    const realUrl = new URL(inputUrl, 'x:/');
    const values = {};
    for(const key in realUrl)values[key] = realUrl[key];
    values.href = inputUrl;
    values.pathname = inputUrl.replace(/[?#].*/, '');
    values.origin = values.protocol = '';
    values.toString = values.toJSON = (..._args)=>inputUrl;
    for(const key in values)Object.defineProperty(this, key, {
        enumerable: true,
        configurable: true,
        value: values[key]
    });
};
relativeURL.prototype = URL.prototype;
contextPrototype.U = relativeURL;
/**
 * Utility function to ensure all variants of an enum are handled.
 */ function invariant(never, computeMessage) {
    throw new Error(`Invariant: ${computeMessage(never)}`);
}
/**
 * Constructs an error message for when a module factory is not available.
 */ function factoryNotAvailableMessage(moduleId, sourceType, sourceData) {
    let instantiationReason;
    switch(sourceType){
        case 0:
            instantiationReason = `as a runtime entry of chunk ${sourceData}`;
            break;
        case 1:
            instantiationReason = `because it was required from module ${sourceData}`;
            break;
        case 2:
            instantiationReason = 'because of an HMR update';
            break;
        default:
            invariant(sourceType, (sourceType)=>`Unknown source type: ${sourceType}`);
    }
    return `Module ${moduleId} was instantiated ${instantiationReason}, but the module factory is not available.`;
}
/**
 * Returns a `file://` URL under a synthetic directory named after `root`
 * (`ROOT` for the project root), for when the real filesystem path is unknown.
 * The root name and path segments are percent-encoded so the result is always
 * a valid file URI.
 */ function placeholderFileUrl(modulePath, root) {
    return `file:///${encodeURIComponent(root ?? 'ROOT')}/${modulePath.split('/').map(encodeURIComponent).join('/')}`;
}
/**
 * A stub function to make `require` available but non-functional in ESM.
 */ function requireStub(_moduleId) {
    throw new Error('dynamic usage of require is not supported');
}
contextPrototype.z = requireStub;
// Make `globalThis` available to the module in a way that cannot be shadowed by a local variable.
contextPrototype.g = globalThis;
function applyModuleFactoryName(factory) {
    // Give the module factory a nice name to improve stack traces.
    Object.defineProperty(factory, 'name', {
        value: 'module evaluation'
    });
}
/// <reference path="./runtime-types.d.ts" />
/// <reference path="./runtime-utils.ts" />
/**
 * Top-level-await / async-module machinery. This is only included in the runtime
 * when the module graph actually contains an async module (a module with
 * top-level await, or one that transitively depends on one). When no async
 * module is present, the chunk items never reference `__turbopack_context__.a`,
 * so this whole file can be omitted.
 *
 * everything below is adapted from webpack
 * https://github.com/webpack/webpack/blob/6be4065ade1e252c1d8dcba4af0f43e32af1bdc1/lib/runtime/AsyncModuleRuntimeModule.js#L13
 */ const turbopackQueues = Symbol('turbopack queues');
const turbopackExports = Symbol('turbopack exports');
const turbopackError = Symbol('turbopack error');
function isPromise(maybePromise) {
    return maybePromise != null && typeof maybePromise === 'object' && 'then' in maybePromise && typeof maybePromise.then === 'function';
}
function isAsyncModuleExt(obj) {
    return turbopackQueues in obj;
}
function createPromise() {
    let resolve;
    let reject;
    const promise = new Promise((res, rej)=>{
        reject = rej;
        resolve = res;
    });
    return {
        promise,
        resolve: resolve,
        reject: reject
    };
}
function resolveQueue(queue) {
    if (queue && queue.status !== 1) {
        queue.status = 1;
        queue.forEach((fn)=>fn.queueCount--);
        queue.forEach((fn)=>fn.queueCount-- ? fn.queueCount++ : fn());
    }
}
function wrapDeps(deps) {
    return deps.map((dep)=>{
        if (dep !== null && typeof dep === 'object') {
            if (isAsyncModuleExt(dep)) return dep;
            if (isPromise(dep)) {
                const queue = Object.assign([], {
                    status: 0
                });
                const obj = {
                    [turbopackExports]: {},
                    [turbopackQueues]: (fn)=>fn(queue)
                };
                dep.then((res)=>{
                    obj[turbopackExports] = res;
                    resolveQueue(queue);
                }, (err)=>{
                    obj[turbopackError] = err;
                    resolveQueue(queue);
                });
                return obj;
            }
        }
        return {
            [turbopackExports]: dep,
            [turbopackQueues]: ()=>{}
        };
    });
}
function asyncModule(body, hasAwait) {
    const module = this.m;
    const queue = hasAwait ? Object.assign([], {
        status: -1
    }) : undefined;
    const depQueues = new Set();
    const { resolve, reject, promise: rawPromise } = createPromise();
    const promise = Object.assign(rawPromise, {
        [turbopackExports]: module.exports,
        [turbopackQueues]: (fn)=>{
            queue && fn(queue);
            depQueues.forEach(fn);
            promise['catch'](()=>{});
        }
    });
    const attributes = {
        get () {
            return promise;
        },
        set (v) {
            // Calling `esmExport` leads to this.
            if (v !== promise) {
                promise[turbopackExports] = v;
            }
        }
    };
    Object.defineProperty(module, 'exports', attributes);
    Object.defineProperty(module, 'namespaceObject', attributes);
    function handleAsyncDependencies(deps) {
        const currentDeps = wrapDeps(deps);
        const getResult = ()=>currentDeps.map((d)=>{
                if (d[turbopackError]) throw d[turbopackError];
                return d[turbopackExports];
            });
        const { promise, resolve } = createPromise();
        const fn = Object.assign(()=>resolve(getResult), {
            queueCount: 0
        });
        function fnQueue(q) {
            if (q !== queue && !depQueues.has(q)) {
                depQueues.add(q);
                if (q && q.status === 0) {
                    fn.queueCount++;
                    q.push(fn);
                }
            }
        }
        currentDeps.map((dep)=>dep[turbopackQueues](fnQueue));
        return fn.queueCount ? promise : getResult();
    }
    function asyncResult(err) {
        if (err) {
            reject(promise[turbopackError] = err);
        } else {
            resolve(promise[turbopackExports]);
        }
        resolveQueue(queue);
    }
    body(handleAsyncDependencies, asyncResult);
    if (queue && queue.status === -1) {
        queue.status = 0;
    }
}
contextPrototype.a = asyncModule;
/// <reference path="../shared/runtime/runtime-utils.ts" />
/// A 'base' utilities to support runtime can have externals.
/// Currently this is for node.js / edge runtime both.
/// If a fn requires node.js specific behavior, it should be placed in `node-external-utils` instead.
async function externalImport(id) {
    let raw;
    try {
        switch (id) {
  case "next/dist/compiled/@vercel/og/index.node.js":
    raw = await import("next/dist/compiled/@vercel/og/index.edge.js");
    break;
  default:
    raw = await import(id);
};
    } catch (err) {
        // TODO(alexkirsz) This can happen when a client-side module tries to load
        // an external module we don't provide a shim for (e.g. querystring, url).
        // For now, we fail semi-silently, but in the future this should be a
        // compilation error.
        throw new Error(`Failed to load external module ${id}: ${err}`);
    }
    if (raw && raw.__esModule && raw.default && 'default' in raw.default) {
        return interopEsm(raw.default, createNS(raw), true);
    }
    return raw;
}
contextPrototype.y = externalImport;
function externalRequire(id, thunk, esm = false) {
    let raw;
    try {
        raw = thunk();
    } catch (err) {
        // TODO(alexkirsz) This can happen when a client-side module tries to load
        // an external module we don't provide a shim for (e.g. querystring, url).
        // For now, we fail semi-silently, but in the future this should be a
        // compilation error.
        throw new Error(`Failed to load external module ${id}: ${err}`);
    }
    if (!esm || raw.__esModule) {
        return raw;
    }
    return interopEsm(raw, createNS(raw), true);
}
externalRequire.resolve = (id, options)=>{
    return require.resolve(id, options);
};
contextPrototype.x = externalRequire;
/* eslint-disable @typescript-eslint/no-unused-vars */ const path = require('path');
const relativePathToRuntimeRoot = path.relative(RUNTIME_PUBLIC_PATH, '.');
// Compute the relative path to the `distDir`.
const relativePathToDistRoot = path.join(relativePathToRuntimeRoot, RELATIVE_ROOT_PATH);
const RUNTIME_ROOT = path.resolve(__filename, relativePathToRuntimeRoot);
// Compute the absolute path to the root, by stripping distDir from the absolute path to this file.
const ABSOLUTE_ROOT = path.resolve(__filename, relativePathToDistRoot);
/**
 * Returns an absolute path to the given module path.
 * Module path should be relative, either path to a file or a directory.
 *
 * This fn allows to calculate an absolute path for some global static values, such as
 * `__dirname` or `import.meta.url` that Turbopack will not embeds in compile time.
 * See ImportMetaBinding::code_generation for the usage.
 */ function resolveAbsolutePath(modulePath) {
    if (modulePath) {
        return path.join(ABSOLUTE_ROOT, modulePath);
    }
    return ABSOLUTE_ROOT;
}
Context.prototype.P = resolveAbsolutePath;
/**
 * Returns an absolute `file://` URL for the given module path, which is
 * relative to the project root or the named `root`.
 *
 * Uses `url.pathToFileURL` so that the resulting URL is a valid file URI on
 * all platforms (forward slashes on Windows, drive letters handled
 * correctly, path segments URL-encoded).
 *
 * The location of a named `root` isn't known at runtime (the output may have
 * been moved away from the sources), so this returns a placeholder URL for it.
 */ function resolveFileUrl(modulePath, root) {
    if (root !== undefined) {
        return placeholderFileUrl(modulePath, root);
    }
    return require('url').pathToFileURL(resolveAbsolutePath(modulePath)).href;
}
Context.prototype.F = resolveFileUrl;
/* eslint-disable @typescript-eslint/no-unused-vars */ /// <reference path="../../shared/runtime/runtime-utils.ts" />
/// <reference path="../../shared-node/base-externals-utils.ts" />
/// <reference path="../../shared-node/node-externals-utils.ts" />
/// <reference path="./nodejs-globals.d.ts" />
/**
 * Base Node.js runtime shared between production and development.
 * Contains chunk loading, module caching, and other non-HMR functionality.
 */ process.env.TURBOPACK = '1';
const url = require('url');
const moduleFactories = new Map();
const moduleCache = new Map();
/**
 * Returns an absolute path to the given module's id.
 */ function resolvePathFromModule(moduleId) {
    const exported = this.r(moduleId);
    const exportedPath = exported?.default ?? exported;
    if (typeof exportedPath !== 'string') {
        return exported;
    }
    const strippedAssetPrefix = exportedPath.slice(ASSET_PREFIX.length);
    const resolved = path.resolve(RUNTIME_ROOT, strippedAssetPrefix);
    return url.pathToFileURL(resolved).href;
}
/**
 * Exports a URL value. No suffix is added in Node.js runtime.
 */ function exportUrl(urlValue, id) {
    exportValue.call(this, urlValue, id);
}
function loadRuntimeChunk(sourcePath, chunkData) {
    if (typeof chunkData === 'string') {
        loadRuntimeChunkPath(sourcePath, chunkData);
    } else {
        loadRuntimeChunkPath(sourcePath, chunkData.path);
    }
}
const loadedChunks = new Set();
const unsupportedLoadChunk = Promise.resolve(undefined);
const loadedChunk = Promise.resolve(undefined);
const chunkCache = new Map();
function clearChunkCache() {
    chunkCache.clear();
    loadedChunks.clear();
}
function loadRuntimeChunkPath(sourcePath, chunkPath) {
    if (!isJs(chunkPath)) {
        // We only support loading JS chunks in Node.js.
        // This branch can be hit when trying to load a CSS chunk.
        return;
    }
    if (loadedChunks.has(chunkPath)) {
        return;
    }
    try {
        const resolved = path.resolve(RUNTIME_ROOT, chunkPath);
        const chunkModules = requireChunk(chunkPath);
        installCompressedModuleFactories(chunkModules, 0, moduleFactories);
        loadedChunks.add(chunkPath);
    } catch (cause) {
        let errorMessage = `Failed to load chunk ${chunkPath}`;
        if (sourcePath) {
            errorMessage += ` from runtime for chunk ${sourcePath}`;
        }
        const error = new Error(errorMessage, {
            cause
        });
        error.name = 'ChunkLoadError';
        throw error;
    }
}
function loadChunkAsync(chunkData) {
    const chunkPath = typeof chunkData === 'string' ? chunkData : chunkData.path;
    if (!isJs(chunkPath)) {
        // We only support loading JS chunks in Node.js.
        // This branch can be hit when trying to load a CSS chunk.
        return unsupportedLoadChunk;
    }
    let entry = chunkCache.get(chunkPath);
    if (entry === undefined) {
        try {
            // resolve to an absolute path to simplify `require` handling
            const resolved = path.resolve(RUNTIME_ROOT, chunkPath);
            // TODO: consider switching to `import()` to enable concurrent chunk loading and async file io
            // However this is incompatible with hot reloading (since `import` doesn't use the require cache)
            const chunkModules = requireChunk(chunkPath);
            installCompressedModuleFactories(chunkModules, 0, moduleFactories);
            entry = loadedChunk;
        } catch (cause) {
            const errorMessage = `Failed to load chunk ${chunkPath} from module ${this.m.id}`;
            const error = new Error(errorMessage, {
                cause
            });
            error.name = 'ChunkLoadError';
            // Cache the failure promise, future requests will also get this same rejection
            entry = Promise.reject(error);
        }
        chunkCache.set(chunkPath, entry);
    }
    // TODO: Return an instrumented Promise that React can use instead of relying on referential equality.
    return entry;
}
contextPrototype.l = loadChunkAsync;
function loadChunkAsyncByUrl(chunkUrl) {
    const path1 = url.fileURLToPath(new URL(chunkUrl, RUNTIME_ROOT));
    return loadChunkAsync.call(this, path1);
}
contextPrototype.L = loadChunkAsyncByUrl;
// Shared runtime primitive: the root that on-disk chunk paths are resolved
// against. Used by the bundled wasm helper (exposed as `__turbopack_runtime_root__`).
contextPrototype.w = RUNTIME_ROOT;
const regexJsUrl = /\.js(?:\?[^#]*)?(?:#.*)?$/;
/**
 * Checks if a given path/URL ends with .js, optionally followed by ?query or #fragment.
 */ function isJs(chunkUrlOrPath) {
    return regexJsUrl.test(chunkUrlOrPath);
}
/* eslint-disable @typescript-eslint/no-unused-vars */ /// <reference path="./runtime-base.ts" />
/**
 * Production Node.js runtime.
 * Uses ModuleWithDirection and simple module instantiation without HMR support.
 */ // moduleCache and moduleFactories are declared in runtime-base.ts
// this is read in runtime-utils.ts so it creates a module with direction for hmr
createModuleWithDirectionFlag = true;
const nodeContextPrototype = Context.prototype;
nodeContextPrototype.q = exportUrl;
nodeContextPrototype.M = moduleFactories;
// Cast moduleCache to ModuleWithDirection for production mode
nodeContextPrototype.c = moduleCache;
nodeContextPrototype.R = resolvePathFromModule;
nodeContextPrototype.C = clearChunkCache;
function instantiateModule(id, sourceType, sourceData) {
    const moduleFactory = moduleFactories.get(id);
    if (typeof moduleFactory !== 'function') {
        // This can happen if modules incorrectly handle HMR disposes/updates,
        // e.g. when they keep a `setTimeout` around which still executes old code
        // and contains e.g. a `require("something")` call.
        throw new Error(factoryNotAvailableMessage(id, sourceType, sourceData));
    }
    const module1 = createModuleWithDirection(id);
    const exports = module1.exports;
    moduleCache.set(id, module1);
    const context = new Context(module1, exports);
    // NOTE(alexkirsz) This can fail when the module encounters a runtime error.
    try {
        moduleFactory(context, module1, exports);
    } catch (error) {
        module1.error = error;
        throw error;
    }
    ;
    module1.loaded = true;
    if (module1.namespaceObject && module1.exports !== module1.namespaceObject) {
        // in case of a circular dependency: cjs1 -> esm2 -> cjs1
        interopEsm(module1.exports, module1.namespaceObject);
    }
    return module1;
}
/**
 * Retrieves a module from the cache, or instantiate it if it is not cached.
 */ // @ts-ignore
function getOrInstantiateModuleFromParent(id, sourceModule) {
    const module1 = moduleCache.get(id);
    if (module1) {
        if (module1.error) {
            throw module1.error;
        }
        return module1;
    }
    return instantiateModule(id, SourceType.Parent, sourceModule.id);
}
/**
 * Instantiates a runtime module.
 */ function instantiateRuntimeModule(chunkPath, moduleId) {
    return instantiateModule(moduleId, SourceType.Runtime, chunkPath);
}
/**
 * Retrieves a module from the cache, or instantiate it as a runtime module if it is not cached.
 */ // @ts-ignore TypeScript doesn't separate this module space from the browser runtime
function getOrInstantiateRuntimeModule(chunkPath, moduleId) {
    const module1 = moduleCache.get(moduleId);
    if (module1) {
        if (module1.error) {
            throw module1.error;
        }
        return module1;
    }
    return instantiateRuntimeModule(chunkPath, moduleId);
}
module.exports = (sourcePath)=>({
        m: (id)=>getOrInstantiateRuntimeModule(sourcePath, id),
        c: (chunkData)=>loadRuntimeChunk(sourcePath, chunkData)
    });


//# sourceMappingURL=%5Bturbopack%5D_runtime.js.map

  function requireChunk(chunkPath) {
    switch(chunkPath) {
      case "server/chunks/ssr/[externals]_next_dist_compiled_@vercel_og_index_node_01np1ap3ph7h4.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/[externals]_next_dist_compiled_@vercel_og_index_node_01np1ap3ph7h4.js");
      case "server/chunks/ssr/[externals]_next_dist_compiled_@vercel_og_index_node_0bu-jqmjvjevn.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/[externals]_next_dist_compiled_@vercel_og_index_node_0bu-jqmjvjevn.js");
      case "server/chunks/ssr/[root-of-the-server]__06ory-ggt9oxj._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/[root-of-the-server]__06ory-ggt9oxj._.js");
      case "server/chunks/ssr/[root-of-the-server]__0hhjllmm0avuo._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/[root-of-the-server]__0hhjllmm0avuo._.js");
      case "server/chunks/ssr/[root-of-the-server]__0vo4mv9pkupmb._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/[root-of-the-server]__0vo4mv9pkupmb._.js");
      case "server/chunks/ssr/[root-of-the-server]__1_-jd5ntt1q-f._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/[root-of-the-server]__1_-jd5ntt1q-f._.js");
      case "server/chunks/ssr/[root-of-the-server]__1s1u_bpqyp7-_._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/[root-of-the-server]__1s1u_bpqyp7-_._.js");
      case "server/chunks/ssr/[turbopack]_runtime.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/[turbopack]_runtime.js");
      case "server/chunks/ssr/_0iywngb71ikfl._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_0iywngb71ikfl._.js");
      case "server/chunks/ssr/_0nz1w12kq_aoz._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_0nz1w12kq_aoz._.js");
      case "server/chunks/ssr/_next-internal_server_app__not-found_page_actions_0pt47yrisjoev.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_next-internal_server_app__not-found_page_actions_0pt47yrisjoev.js");
      case "server/chunks/ssr/node_modules_1v8oamjm0j5c0._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/node_modules_1v8oamjm0j5c0._.js");
      case "server/chunks/ssr/node_modules_next_dist_0-amwqbrge23p._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/node_modules_next_dist_0-amwqbrge23p._.js");
      case "server/chunks/ssr/node_modules_next_dist_1khq67j4vo9y4._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/node_modules_next_dist_1khq67j4vo9y4._.js");
      case "server/chunks/ssr/node_modules_next_dist_client_components_0bew68i643j53._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/node_modules_next_dist_client_components_0bew68i643j53._.js");
      case "server/chunks/ssr/node_modules_next_dist_client_components_0wpq8j32_ibz4._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/node_modules_next_dist_client_components_0wpq8j32_ibz4._.js");
      case "server/chunks/ssr/node_modules_next_dist_client_components_builtin_forbidden_0symwr9mbf-fh.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/node_modules_next_dist_client_components_builtin_forbidden_0symwr9mbf-fh.js");
      case "server/chunks/ssr/node_modules_next_dist_client_components_builtin_unauthorized_0l_sp0xky89qu.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/node_modules_next_dist_client_components_builtin_unauthorized_0l_sp0xky89qu.js");
      case "server/chunks/ssr/node_modules_next_dist_compiled_16tqnelc93e3o._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/node_modules_next_dist_compiled_16tqnelc93e3o._.js");
      case "server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_0r6cz1yu1twud.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_0r6cz1yu1twud.js");
      case "server/chunks/ssr/[root-of-the-server]__00c-9zgh4srji._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/[root-of-the-server]__00c-9zgh4srji._.js");
      case "server/chunks/ssr/[root-of-the-server]__08kqun19v6wc5._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/[root-of-the-server]__08kqun19v6wc5._.js");
      case "server/chunks/ssr/[root-of-the-server]__0larnmmq1b32t._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/[root-of-the-server]__0larnmmq1b32t._.js");
      case "server/chunks/ssr/_00rt5ydj3xb4l._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_00rt5ydj3xb4l._.js");
      case "server/chunks/ssr/_08apjb3tuxhlc._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_08apjb3tuxhlc._.js");
      case "server/chunks/ssr/_09f1fkem3-oft._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_09f1fkem3-oft._.js");
      case "server/chunks/ssr/_0nz0rl9vxtbjn._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_0nz0rl9vxtbjn._.js");
      case "server/chunks/ssr/_0ws70-wr5p4hw._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_0ws70-wr5p4hw._.js");
      case "server/chunks/ssr/_100jwl26hnwp1._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_100jwl26hnwp1._.js");
      case "server/chunks/ssr/_11br1mgl-edj3._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_11br1mgl-edj3._.js");
      case "server/chunks/ssr/_1c20iskeixyw-._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_1c20iskeixyw-._.js");
      case "server/chunks/ssr/_1neyworv6bw72._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_1neyworv6bw72._.js");
      case "server/chunks/ssr/_next-internal_server_app_(en)_about_page_actions_0sdr_u-dz832l.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_next-internal_server_app_(en)_about_page_actions_0sdr_u-dz832l.js");
      case "server/chunks/ssr/app_(en)_error_tsx_0q--9q4v_sfms._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/app_(en)_error_tsx_0q--9q4v_sfms._.js");
      case "server/chunks/ssr/components_pages_AboutPage_tsx_1zkhlix1me8it._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/components_pages_AboutPage_tsx_1zkhlix1me8it._.js");
      case "server/chunks/ssr/components_shared_ContactForm_tsx_0_xtwbntmeney._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/components_shared_ContactForm_tsx_0_xtwbntmeney._.js");
      case "server/chunks/ssr/components_ui_button_tsx_0yp0aviucmdet._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/components_ui_button_tsx_0yp0aviucmdet._.js");
      case "server/chunks/ssr/dictionaries_index_ts_1xeyooxx1ulwe._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/dictionaries_index_ts_1xeyooxx1ulwe._.js");
      case "server/chunks/ssr/node_modules_1jbtcgyhj049i._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/node_modules_1jbtcgyhj049i._.js");
      case "server/chunks/ssr/node_modules_@radix-ui_0rxlgs27h_c3q._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/node_modules_@radix-ui_0rxlgs27h_c3q._.js");
      case "server/chunks/ssr/node_modules_next_dist_0z_oheoyvwq5g._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/node_modules_next_dist_0z_oheoyvwq5g._.js");
      case "server/chunks/ssr/node_modules_next_dist_1c5t_vsn6u8fr._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/node_modules_next_dist_1c5t_vsn6u8fr._.js");
      case "server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_1_uj4pvqzo2r6.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_1_uj4pvqzo2r6.js");
      case "server/chunks/ssr/[root-of-the-server]__0ypl3lbdh-buo._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/[root-of-the-server]__0ypl3lbdh-buo._.js");
      case "server/chunks/ssr/_next-internal_server_app_(en)_calculators_page_actions_0zdaeqtkt4457.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_next-internal_server_app_(en)_calculators_page_actions_0zdaeqtkt4457.js");
      case "server/chunks/ssr/components_1v9_5v6pyyvq0._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/components_1v9_5v6pyyvq0._.js");
      case "server/chunks/ssr/components_calculators_CalculatorSearch_tsx_0xkxzc9hyb5b1._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/components_calculators_CalculatorSearch_tsx_0xkxzc9hyb5b1._.js");
      case "server/chunks/ssr/node_modules_lucide-react_dist_esm_icons_chevron-down_mjs_1envwoqnw23ll._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/node_modules_lucide-react_dist_esm_icons_chevron-down_mjs_1envwoqnw23ll._.js");
      case "server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_10yx2ex2mshu5.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_10yx2ex2mshu5.js");
      case "server/chunks/ssr/[root-of-the-server]__1vch4zyu2ybb_._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/[root-of-the-server]__1vch4zyu2ybb_._.js");
      case "server/chunks/ssr/_next-internal_server_app_(en)_contact_page_actions_0v5u3u_zpusb3.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_next-internal_server_app_(en)_contact_page_actions_0v5u3u_zpusb3.js");
      case "server/chunks/ssr/components_07_3ux157yuvi._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/components_07_3ux157yuvi._.js");
      case "server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_13z3wcdtp-unv.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_13z3wcdtp-unv.js");
      case "server/chunks/ssr/[root-of-the-server]__1or1mozayj58d._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/[root-of-the-server]__1or1mozayj58d._.js");
      case "server/chunks/ssr/_next-internal_server_app_(en)_content-rights_page_actions_0qnmsqzn2hmes.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_next-internal_server_app_(en)_content-rights_page_actions_0qnmsqzn2hmes.js");
      case "server/chunks/ssr/components_pages_LegalPages_tsx_0egkaavmmw0px._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/components_pages_LegalPages_tsx_0egkaavmmw0px._.js");
      case "server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_1zq51soh4uflz.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_1zq51soh4uflz.js");
      case "server/chunks/ssr/[root-of-the-server]__0kg1y2mkugsq7._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/[root-of-the-server]__0kg1y2mkugsq7._.js");
      case "server/chunks/ssr/_020xibf9f8jsd._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_020xibf9f8jsd._.js");
      case "server/chunks/ssr/_0vr6vfs4ub7rc._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_0vr6vfs4ub7rc._.js");
      case "server/chunks/ssr/_next-internal_server_app_(en)_features_page_actions_1w340y_f2f7wh.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_next-internal_server_app_(en)_features_page_actions_1w340y_f2f7wh.js");
      case "server/chunks/ssr/components_pages_FeaturesPage_tsx_0zevum4b1_lsn._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/components_pages_FeaturesPage_tsx_0zevum4b1_lsn._.js");
      case "server/chunks/ssr/components_shared_Reveal_tsx_0fi4g10-iag80._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/components_shared_Reveal_tsx_0fi4g10-iag80._.js");
      case "server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_1nwpz3y8u7s0z.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_1nwpz3y8u7s0z.js");
      case "server/chunks/ssr/[root-of-the-server]__0u7qoc75wxbqt._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/[root-of-the-server]__0u7qoc75wxbqt._.js");
      case "server/chunks/ssr/_08gp_xp9goeju._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_08gp_xp9goeju._.js");
      case "server/chunks/ssr/_0aep5gl489inw._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_0aep5gl489inw._.js");
      case "server/chunks/ssr/_0wuvi-falrp-g._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_0wuvi-falrp-g._.js");
      case "server/chunks/ssr/_1emj6oocx_2ww._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_1emj6oocx_2ww._.js");
      case "server/chunks/ssr/_next-internal_server_app_(en)_page_actions_0ypkqr3h-pykn.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_next-internal_server_app_(en)_page_actions_0ypkqr3h-pykn.js");
      case "server/chunks/ssr/components_pages_HomePage_tsx_0_4th4ynde8as._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/components_pages_HomePage_tsx_0_4th4ynde8as._.js");
      case "server/chunks/ssr/components_ui_accordion_tsx_157zq5w1dsu4h._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/components_ui_accordion_tsx_157zq5w1dsu4h._.js");
      case "server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_1uwui98_yimyf.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_1uwui98_yimyf.js");
      case "server/chunks/ssr/_07xh4cxfyxc1s._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_07xh4cxfyxc1s._.js");
      case "server/chunks/ssr/_1qerx2jeziujv._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_1qerx2jeziujv._.js");
      case "server/chunks/ssr/_next-internal_server_app_(en)_pricing_page_actions_1g-s1l5283va3.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_next-internal_server_app_(en)_pricing_page_actions_1g-s1l5283va3.js");
      case "server/chunks/ssr/components_pages_PricingPage_tsx_18ky6d9_m-5ea._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/components_pages_PricingPage_tsx_18ky6d9_m-5ea._.js");
      case "server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_12a6rmumqg74t.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_12a6rmumqg74t.js");
      case "server/chunks/ssr/[root-of-the-server]__11atar1r7p82b._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/[root-of-the-server]__11atar1r7p82b._.js");
      case "server/chunks/ssr/_next-internal_server_app_(en)_privacy_page_actions_1a-vxuetiwono.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_next-internal_server_app_(en)_privacy_page_actions_1a-vxuetiwono.js");
      case "server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_0b8avohtlpxdn.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_0b8avohtlpxdn.js");
      case "server/chunks/ssr/[root-of-the-server]__04s21g0t6n45l._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/[root-of-the-server]__04s21g0t6n45l._.js");
      case "server/chunks/ssr/_next-internal_server_app_(en)_terms_page_actions_15f-q0fboi0zw.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_next-internal_server_app_(en)_terms_page_actions_15f-q0fboi0zw.js");
      case "server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_0u2f74y7qamij.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_0u2f74y7qamij.js");
      case "server/chunks/ssr/[root-of-the-server]__1p8t45mgy3p15._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/[root-of-the-server]__1p8t45mgy3p15._.js");
      case "server/chunks/ssr/_next-internal_server_app_(en)_[___rest]_page_actions_01e9rbalo1w-x.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_next-internal_server_app_(en)_[___rest]_page_actions_01e9rbalo1w-x.js");
      case "server/chunks/ssr/node_modules_next_dist_04np03k-4mfzu._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/node_modules_next_dist_04np03k-4mfzu._.js");
      case "server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_1soa5vs4_dpzb.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_1soa5vs4_dpzb.js");
      case "server/chunks/[externals]__18og1f9d5crv-._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/[externals]__18og1f9d5crv-._.js");
      case "server/chunks/[root-of-the-server]__1v1-l-83czzsr._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/[root-of-the-server]__1v1-l-83czzsr._.js");
      case "server/chunks/[turbopack]_runtime.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/[turbopack]_runtime.js");
      case "server/chunks/_013mswtsyfnoo._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/_013mswtsyfnoo._.js");
      case "server/chunks/_next-internal_server_app_apple-icon_png_route_actions_0jcl8aui56a1m.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/_next-internal_server_app_apple-icon_png_route_actions_0jcl8aui56a1m.js");
      case "server/chunks/_0af5o7j8b0tqu._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/_0af5o7j8b0tqu._.js");
      case "server/chunks/_next-internal_server_app_icon_png_route_actions_1-lsc8hsfphob.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/_next-internal_server_app_icon_png_route_actions_1-lsc8hsfphob.js");
      case "server/chunks/[externals]_next_dist_compiled_@vercel_og_index_node_01np1ap3ph7h4.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/[externals]_next_dist_compiled_@vercel_og_index_node_01np1ap3ph7h4.js");
      case "server/chunks/[root-of-the-server]__0r3y-wzo4mase._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/[root-of-the-server]__0r3y-wzo4mase._.js");
      case "server/chunks/_0zc7ty0ihqxb6._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/_0zc7ty0ihqxb6._.js");
      case "server/chunks/_next-internal_server_app_opengraph-image_route_actions_1n32_cshpygg5.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/_next-internal_server_app_opengraph-image_route_actions_1n32_cshpygg5.js");
      case "server/chunks/[root-of-the-server]__1bxiks9orffl4._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/[root-of-the-server]__1bxiks9orffl4._.js");
      case "server/chunks/_211voqeezkggc._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/_211voqeezkggc._.js");
      case "server/chunks/_next-internal_server_app_robots_txt_route_actions_15vc_89wprgh5.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/_next-internal_server_app_robots_txt_route_actions_15vc_89wprgh5.js");
      case "server/chunks/node_modules_next_dist_16uekqf-emgzs._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/node_modules_next_dist_16uekqf-emgzs._.js");
      case "server/chunks/_1tpdjxmbuvj7w._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/_1tpdjxmbuvj7w._.js");
      case "server/chunks/_next-internal_server_app_sitemap_xml_route_actions_05l5km9x9dlo2.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/_next-internal_server_app_sitemap_xml_route_actions_05l5km9x9dlo2.js");
      case "server/chunks/ssr/_0_5v1h65-giqa._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_0_5v1h65-giqa._.js");
      case "server/chunks/ssr/_0fs4_xxq1_-9_._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_0fs4_xxq1_-9_._.js");
      case "server/chunks/ssr/_1q9a6ztymhqy-._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_1q9a6ztymhqy-._.js");
      case "server/chunks/ssr/_1simldw71_wrf._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_1simldw71_wrf._.js");
      case "server/chunks/ssr/_next-internal_server_app_ta_about_page_actions_2043xpin5fxao.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_next-internal_server_app_ta_about_page_actions_2043xpin5fxao.js");
      case "server/chunks/ssr/app_ta_error_tsx_16dlypxiywetq._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/app_ta_error_tsx_16dlypxiywetq._.js");
      case "server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_1chwrlhnr57mm.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_1chwrlhnr57mm.js");
      case "server/chunks/ssr/[root-of-the-server]__0scd3osufvzxg._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/[root-of-the-server]__0scd3osufvzxg._.js");
      case "server/chunks/ssr/_next-internal_server_app_ta_calculators_page_actions_0623zote8g0y7.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_next-internal_server_app_ta_calculators_page_actions_0623zote8g0y7.js");
      case "server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_1foy09u9hrk6c.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_1foy09u9hrk6c.js");
      case "server/chunks/ssr/[root-of-the-server]__17b6lhbn00862._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/[root-of-the-server]__17b6lhbn00862._.js");
      case "server/chunks/ssr/_next-internal_server_app_ta_contact_page_actions_07t0mhn_madu1.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_next-internal_server_app_ta_contact_page_actions_07t0mhn_madu1.js");
      case "server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_0r20z22vqg8l2.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_0r20z22vqg8l2.js");
      case "server/chunks/ssr/[root-of-the-server]__03owbsfre_4ed._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/[root-of-the-server]__03owbsfre_4ed._.js");
      case "server/chunks/ssr/_next-internal_server_app_ta_content-rights_page_actions_0lg1aszk2j_ra.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_next-internal_server_app_ta_content-rights_page_actions_0lg1aszk2j_ra.js");
      case "server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_0v4bokcc2l137.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_0v4bokcc2l137.js");
      case "server/chunks/ssr/[root-of-the-server]__0ixa4qul5ti29._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/[root-of-the-server]__0ixa4qul5ti29._.js");
      case "server/chunks/ssr/_next-internal_server_app_ta_features_page_actions_0ob1xdu6-pylq.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_next-internal_server_app_ta_features_page_actions_0ob1xdu6-pylq.js");
      case "server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_1itszaipat0m7.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_1itszaipat0m7.js");
      case "server/chunks/ssr/_1xdhtggglzqf-._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_1xdhtggglzqf-._.js");
      case "server/chunks/ssr/_next-internal_server_app_ta_page_actions_13matvwwchxgy.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_next-internal_server_app_ta_page_actions_13matvwwchxgy.js");
      case "server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_0v-ry_umg-zn4.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_0v-ry_umg-zn4.js");
      case "server/chunks/ssr/_01ugnhyu0b3mn._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_01ugnhyu0b3mn._.js");
      case "server/chunks/ssr/_next-internal_server_app_ta_pricing_page_actions_1du43ijw-sz_l.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_next-internal_server_app_ta_pricing_page_actions_1du43ijw-sz_l.js");
      case "server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_1keceptz_6_kc.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_1keceptz_6_kc.js");
      case "server/chunks/ssr/[root-of-the-server]__09dj3s594z1hg._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/[root-of-the-server]__09dj3s594z1hg._.js");
      case "server/chunks/ssr/_next-internal_server_app_ta_privacy_page_actions_0xv-d93bj5qds.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_next-internal_server_app_ta_privacy_page_actions_0xv-d93bj5qds.js");
      case "server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_1i-sook2gv123.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_1i-sook2gv123.js");
      case "server/chunks/ssr/[root-of-the-server]__10dpa84pmogl2._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/[root-of-the-server]__10dpa84pmogl2._.js");
      case "server/chunks/ssr/_next-internal_server_app_ta_terms_page_actions_04p3ovf7bjg-0.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_next-internal_server_app_ta_terms_page_actions_04p3ovf7bjg-0.js");
      case "server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_124_-sd7ewx5t.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_124_-sd7ewx5t.js");
      case "server/chunks/ssr/[root-of-the-server]__1u1o4zxhycjfg._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/[root-of-the-server]__1u1o4zxhycjfg._.js");
      case "server/chunks/ssr/_next-internal_server_app_ta_[___rest]_page_actions_0bfr9nqycnzok.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_next-internal_server_app_ta_[___rest]_page_actions_0bfr9nqycnzok.js");
      case "server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_0k037yw-3c4w1.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_0k037yw-3c4w1.js");
      case "server/chunks/ssr/[root-of-the-server]__0k3hpeeivr322._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/[root-of-the-server]__0k3hpeeivr322._.js");
      case "server/chunks/ssr/[root-of-the-server]__0py1t7q9ntzgc._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/[root-of-the-server]__0py1t7q9ntzgc._.js");
      case "server/chunks/ssr/[root-of-the-server]__1m36mlad62c2a._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/[root-of-the-server]__1m36mlad62c2a._.js");
      case "server/chunks/ssr/_next-internal_server_app__global-error_page_actions_0zi5s8-psc_d2.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/_next-internal_server_app__global-error_page_actions_0zi5s8-psc_d2.js");
      case "server/chunks/ssr/node_modules_next_dist_client_components_builtin_0gv6bzf9otp9u._.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/node_modules_next_dist_client_components_builtin_0gv6bzf9otp9u._.js");
      case "server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_19--w_z4y02i7.js": return require("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/.next/server/chunks/ssr/node_modules_next_dist_esm_build_templates_app-page_19--w_z4y02i7.js");
      default:
        throw new Error(`Not found ${chunkPath}`);
    }
  }


  async function loadWasmChunk(chunkPath) {
    switch (chunkPath) {
      case "C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/node_modules/next/dist/compiled/@vercel/og/resvg.wasm": return (await import("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/node_modules/next/dist/compiled/@vercel/og/resvg.wasm")).default;
      case "C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/node_modules/next/dist/compiled/@vercel/og/yoga.wasm": return (await import("C:/Users/sange/OneDrive/Documents/build web 3/.open-next/server-functions/default/node_modules/next/dist/compiled/@vercel/og/yoga.wasm")).default;
      default:
        throw new Error(`Unknown wasm chunk: ${chunkPath}`);
    }
  }
