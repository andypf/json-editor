/*
MIT License

Copyright (c) 2026 Andreas Pfau

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
"use strict";
(() => {
  // css-inline:src/styles.css
  var styles_default = ':host{display:block;min-width:0;--je-fg:var(--base07)}:host([hidden]){display:none}.container{background-color:var(--base00);color:var(--je-fg);padding:10px;letter-spacing:0.5px;font-family:monospace;border-radius:3px}.toolbar{display:flex;align-items:center;flex-wrap:wrap;margin-bottom:10px;padding-bottom:8px;border-bottom:1px solid var(--base02);gap:6px 10px}.toolbar .options,.toolbar .search-wrapper{display:flex;align-items:center}.toolbar .options{gap:6px;flex-wrap:wrap;flex:0 1 auto}.toolbar .toolbar-group{display:flex;align-items:center;gap:2px}.toolbar .options .toolbar-group+.toolbar-group{margin-left:2px;padding-left:8px;border-left:1px solid var(--base02)}.toolbar-footer{margin-left:auto}.toolbar .icon-wrapper{width:28px;height:28px;display:flex;align-items:center;justify-content:center;padding:0;background:transparent;border:1px solid transparent;border-radius:6px;cursor:pointer;color:var(--je-fg);font:inherit;transition:background-color 0.12s ease,border-color 0.12s ease}.toolbar .icon-wrapper:hover{background-color:rgba(127,127,127,0.12);background-color:color-mix(in srgb,var(--je-fg) 12%,transparent);border-color:var(--base02)}.toolbar .icon-wrapper:active{background-color:rgba(127,127,127,0.2);background-color:color-mix(in srgb,var(--je-fg) 20%,transparent)}.toolbar .icon-wrapper:focus-visible{outline:2px solid var(--je-fg);outline-offset:1px;border-radius:6px}.toolbar .icon-wrapper:first-child{margin-left:0}.toolbar .icon-wrapper:disabled{opacity:0.35;cursor:default}.toolbar .icon-wrapper svg{display:block;width:16px;height:16px}.toolbar .search.icon{color:var(--je-fg);margin-right:6px;opacity:0.8}.toolbar .search-wrapper{gap:6px;background:transparent;border:1px solid var(--base02);border-radius:6px;padding:0 9px;height:28px;flex:1 1 160px;min-width:110px;max-width:360px;transition:border-color 0.15s ease,box-shadow 0.15s ease}.toolbar .search-wrapper:hover{border-color:var(--base03)}.toolbar .search-wrapper:focus-within{border-color:var(--je-fg);box-shadow:0 0 0 2px rgba(102,126,234,0.12);box-shadow:0 0 0 2px color-mix(in srgb,var(--je-fg) 20%,transparent)}.toolbar .search-input{border:none;background:transparent;outline:none;flex:1;font-size:13px;color:var(--je-fg);min-width:0}.toolbar .search-input::placeholder{color:rgba(127,127,127,0.6);color:color-mix(in srgb,var(--je-fg) 55%,transparent);opacity:0.7}.toolbar .search-count{font-size:11px;color:rgba(127,127,127,0.6);color:color-mix(in srgb,var(--je-fg) 62%,transparent);white-space:nowrap;min-width:42px;text-align:right}.toolbar .search-button{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;padding:0;border:none;border-radius:4px;background:transparent;color:var(--je-fg);font:inherit;font-size:15px;line-height:1;cursor:pointer}.toolbar .search-button:hover:not(:disabled){background-color:rgba(127,127,127,0.14);background-color:color-mix(in srgb,var(--je-fg) 14%,transparent)}.toolbar .search-button:focus-visible{outline:2px solid var(--je-fg);outline-offset:1px}.toolbar .search-button:disabled{opacity:0.35;cursor:default}.toolbar .search-filter-toggle.active{background-color:rgba(127,127,127,0.14);background-color:color-mix(in srgb,var(--je-fg) 14%,transparent)}.toolbar .filter.icon{width:12px;height:10px;background-color:currentColor;clip-path:polygon(0 0,100% 0,60% 45%,60% 100%,40% 100%,40% 45%)}.match{background-color:rgba(180,160,0,0.3);background-color:color-mix(in srgb,var(--base0A) 30%,transparent);border-radius:2px;font-weight:bold;color:inherit}.match.current-match{background-color:rgba(180,160,0,0.55);background-color:color-mix(in srgb,var(--base0A) 55%,transparent);color:inherit;outline:1px solid var(--je-fg);outline-offset:1px}.data-row{padding:3px 0}.data-row>.children{display:none;margin-left:calc(var(--tree-step,16px) / 2);padding-left:calc(var(--tree-step,16px) / 2 - 1px);border-left:1px solid var(--base02);border-left-color:color-mix(in srgb,var(--base02) 72%,transparent)}.data-row.expanded>.children{display:block}.container.hide-indent-guides .data-row>.children{border-left-color:transparent}.container.search-filter .data-row.search-hidden{display:none}.data-row .key-value-wrapper{display:flex;align-items:var(--json-viewer-row-align,flex-start)}.data-row .expand-wrapper,.data-row .expand-spacer{display:inline-flex;flex:0 0 var(--tree-step,16px);align-items:center;justify-content:center;width:var(--tree-step,16px);height:1.5em;height:1lh;margin:0;padding:0}.data-row .expand-wrapper{border-radius:4px;cursor:pointer;transition:background-color 0.15s ease}.data-row .expand-wrapper:hover{background-color:var(--base02)}.data-row .key{color:var(--je-fg)}.data-row .key.number{color:var(--je-fg)}.data-row .colon{color:var(--je-fg);margin:0 5px 0 0}.clickable{cursor:pointer}.data-row .opening-parenthesis,.data-row .closing-parenthesis{color:rgba(127,127,127,0.55);color:color-mix(in srgb,var(--je-fg) 55%,transparent)}.data-row .ellipsis{color:var(--base09)}.data-row.expanded>.key-value-wrapper .closing-parenthesis,.data-row.expanded>.key-value-wrapper .ellipsis{display:none}.data-row>.closing-parenthesis{display:none;margin-left:var(--tree-step,16px)}.data-row.expanded>.closing-parenthesis{display:inline-block}.data-row .items-size{margin-left:10px;color:rgba(127,127,127,0.6);color:color-mix(in srgb,var(--je-fg) 62%,transparent);font-style:italic;display:none}.show-size .data-row .items-size{display:inline-block}.data-row .value.bool,.data-row .value.boolean{color:var(--base0E)}.data-row .value.function{color:var(--base0D)}.data-row .value.int,.data-row .value.integer{color:var(--base0F)}.data-row .value.float{color:var(--base0B)}.data-row .value.string{color:var(--base09)}.data-row .value.string .content{overflow-wrap:break-word}.data-row .value.string .content::before{content:open-quote}.data-row .value.string .content::after{content:close-quote}.data-row .value.regexp{color:var(--base0A)}.data-row .value.nan{color:var(--base08)}.data-row .value.null{color:var(--base0A)}.data-row .value.undefined{color:var(--je-fg)}.data-row .value.date{color:var(--base0D)}.data-row .value.nan,.data-row .value.null,.data-row .value.undefined{border-radius:3px;background-color:var(--base02);padding:1px 2px}.data-row .value .type{font-size:smaller;margin-right:4px;opacity:0.8;display:none}.data-row .value .value-data{overflow-wrap:var(--json-viewer-word-break,anywhere);word-break:normal;cursor:text}.readonly .data-row .value .value-data{cursor:default}.show-line-breaks .data-row .value.string .value-data{white-space:pre-wrap}.show-data-types .data-row .value .type{display:inline-block}.data-row .icon-wrapper,.data-row .copy-icon-wrapper{display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:6px;margin:-6px;margin-right:0;border-radius:4px;transition:background-color 0.15s ease}.data-row .icon-wrapper:hover{background-color:var(--base02)}.icon{display:block;position:relative}.icon:before,.icon:after{content:"";position:absolute;display:block}.expand.icon{margin:0}.expand-icon-arrow .expand.icon{width:0;height:0;border-left:solid 6px currentColor;border-top:solid 6px transparent;border-bottom:solid 6px transparent}.expand-icon-arrow .expanded>.key-value-wrapper .expand.icon,.expand-icon-arrow .expanded.icon.expand{transform:rotate(90deg);border-left-color:currentColor}.expand-icon-square .expand.icon,.expand-icon-circle .expand.icon{display:block;width:9px;height:9px;border-radius:2px;border:solid 1px currentColor}.expand-icon-circle .expand.icon{border-radius:50%}.expand-icon-square .expand.icon:before,.expand-icon-circle .expand.icon:before,.expand-icon-square .expand.icon:after,.expand-icon-circle .expand.icon:after{width:5px;height:1px;background-color:currentColor;left:2px;top:4px}.expand-icon-square .expand.icon:after,.expand-icon-circle .expand.icon:after{transform:rotate(90deg)}.expand-icon-square .expanded>.key-value-wrapper .expand.icon:after,.expand-icon-circle .expanded>.key-value-wrapper .expand.icon:after,.expand-icon-square .expand.icon.expanded:after,.expand-icon-circle .expand.icon.expanded:after{display:none}.expand-icon-square .expanded>.key-value-wrapper .expand.icon,.expand-icon-circle .expanded>.key-value-wrapper .expand.icon,.expand-icon-square .expand.icon.expanded,.expand-icon-circle .expanded.expand.icon{border-color:currentColor}.expand-icon-square .expanded>.key-value-wrapper .expand.icon:before,.expand-icon-circle .expanded>.key-value-wrapper .expand.icon:before,.expand-icon-square .expanded.expand.icon:before,.expand-icon-circle .expanded.expand.icon:before{background-color:currentColor}.data-row .key-value-wrapper>.icon-wrapper:last-child{margin-left:2px}.link-icon-wrapper{display:none;text-decoration:none}.show-link .link-icon-wrapper{display:inline-flex}.show-link .link.icon{display:inline-block;visibility:hidden}.show-link .key-value-wrapper:hover .icon.link,.show-link .key-value-wrapper:focus-within .icon.link,.show-link .data-row.selected>.key-value-wrapper .icon.link{visibility:visible}.link.icon{display:none;font-size:12px;line-height:1;color:currentColor}.plus.icon{width:11px;height:1px;background-color:currentColor}.plus.icon:after{content:"";width:11px;height:1px;background-color:currentColor;-webkit-transform:rotate(90deg);transform:rotate(90deg)}.minus.icon{width:11px;height:1px;background-color:currentColor}.indent.icon{color:currentColor;width:17px;height:8px;border-top:solid 1px currentColor;border-bottom:solid 1px currentColor}.indent.icon:before{content:"";position:absolute;top:2px;right:0;width:11px;height:2px;border-top:solid 1px currentColor;border-bottom:solid 1px currentColor}.indent.icon:after{content:"";position:absolute;top:1px;width:0;height:0;border-top:solid 3px transparent;border-bottom:solid 3px transparent;border-left:solid 3px currentColor;border-right:solid 3px transparent}.outdent.icon{color:currentColor;margin-left:2px;width:17px;height:8px;border-top:solid 1px currentColor;border-bottom:solid 1px currentColor}.outdent.icon:before{content:"";top:2px;right:0;width:11px;height:2px;border-top:solid 1px currentColor;border-bottom:solid 1px currentColor}.outdent.icon:after{content:"";top:1px;left:-3px;width:0;height:0;border-top:solid 3px transparent;border-bottom:solid 3px transparent;border-left:solid 3px transparent;border-right:solid 3px currentColor}.refresh.icon{color:currentColor;width:10px;height:10px;border-radius:50%;border-top:solid 1px currentColor;border-bottom:solid 1px currentColor;border-left:solid 1px transparent;border-right:solid 1px currentColor}.refresh.icon:before{content:"";left:1px;top:8px;width:3px;height:3px;border-top:solid 1px currentColor;border-left:solid 1px currentColor;-webkit-transform:rotate(-22.5deg);transform:rotate(-22.5deg)}.info.icon{width:12px;height:11px;border:solid 1px currentColor;border-radius:2px}.info.icon::before{top:5px;left:5px;width:2px;height:5px;background-color:currentColor}.info.icon::after{top:2px;left:5px;width:2px;height:2px;background-color:currentColor}.info.icon.active{background-color:currentColor}.info.icon.active::before,.info.icon.active::after{background-color:var(--base00)}.search.icon{color:currentColor;width:11px;height:11px;border:solid 1px currentColor;border-radius:100%;-webkit-transform:rotate(-45deg);transform:rotate(-45deg)}.search.icon:before{content:"";top:11px;left:5px;height:6px;width:1px;background-color:currentColor}.path-tooltip{position:fixed;background:linear-gradient(135deg,rgba(0,0,0,0.95) 0%,rgba(30,30,30,0.95) 100%);color:#ffffff;padding:6px 12px;border-radius:6px;font-size:12px;font-family:"SF Mono","Monaco","Consolas",monospace;font-weight:500;white-space:nowrap;pointer-events:none;z-index:10000;opacity:0;transform:translateY(4px);transition:opacity 0.2s cubic-bezier(0.4,0,0.2,1),transform 0.2s cubic-bezier(0.4,0,0.2,1);box-shadow:0 4px 12px rgba(0,0,0,0.4),0 0 0 1px rgba(255,255,255,0.1);backdrop-filter:blur(8px);letter-spacing:0.3px}.path-tooltip.visible{opacity:1;transform:translateY(0)}.path-tooltip::before{content:"";position:absolute;bottom:-5px;left:50%;transform:translateX(-50%);width:0;height:0;border-left:6px solid transparent;border-right:6px solid transparent;border-top:5px solid rgba(0,0,0,0.95);filter:drop-shadow(0 2px 2px rgba(0,0,0,0.2))}.closing-parenthesis{position:relative;cursor:help;transition:opacity 0.15s ease}.closing-parenthesis:hover{opacity:0.7}.container{--indent-step:10px;--tree-step:max(16px,calc(var(--indent-step) + 6px))}.editor-content{outline:none}.data-row{position:relative}.data-row>.key-value-wrapper{padding-right:52px}.data-row.has-children>.key-value-wrapper{padding-right:76px}.container:not(.show-copy) .data-row>.key-value-wrapper{padding-right:30px}.container:not(.show-copy) .data-row.has-children>.key-value-wrapper{padding-right:54px}.container.readonly .data-row>.key-value-wrapper{padding-right:26px}.container.readonly .data-row.has-children>.key-value-wrapper{padding-right:26px}.container.readonly:not(.show-copy) .data-row>.key-value-wrapper{padding-right:0}.data-row:focus{outline:none}.data-row .icon-wrapper{color:var(--je-fg)}.data-row.selected>.key-value-wrapper{background-color:rgba(127,127,127,0.18);background-color:color-mix(in srgb,var(--base02) 70%,transparent);border-radius:3px}.data-row:focus-visible>.key-value-wrapper{outline:1px solid var(--je-fg);outline-offset:1px;border-radius:3px}.data-row.editing>.key-value-wrapper{background-color:rgba(127,127,127,0.12);background-color:color-mix(in srgb,var(--base02) 45%,transparent);border-radius:3px}.data-row.invalid>.key-value-wrapper{background-color:rgba(200,60,60,0.12);background-color:color-mix(in srgb,var(--base08) 18%,transparent)}.empty-state{color:rgba(127,127,127,0.6);color:color-mix(in srgb,var(--je-fg) 62%,transparent);font-style:italic;padding:8px 2px}.data-row.editing .value{flex:1 1 auto;min-width:0;max-width:100%}.data-row.editing .value .type{display:none}.editor-input{font:inherit;letter-spacing:inherit;color:inherit;background-color:var(--base00);border:0;border-radius:3px;box-shadow:inset 0 0 0 1px rgba(127,127,127,0.35);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--je-fg) 35%,transparent);padding:0 2px;outline:none;appearance:none;box-sizing:border-box;height:1.2em;min-width:4ch;max-width:100%;vertical-align:baseline}.editor-input:focus{box-shadow:inset 0 0 0 1px rgba(127,127,127,0.5),0 0 0 2px rgba(100,140,255,0.25);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--je-fg) 50%,transparent),0 0 0 2px color-mix(in srgb,var(--je-fg) 20%,transparent)}textarea.editor-input{display:inline-block;vertical-align:top;resize:none;white-space:pre-wrap;overflow-wrap:anywhere;word-break:break-word;overflow-x:hidden;overflow-y:hidden;height:auto;min-height:1.2em;line-height:1.2;padding:0 2px}.editor-input.key-input{color:var(--je-fg);box-shadow:inset 0 0 0 1px rgba(127,127,127,0.45);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--je-fg) 45%,transparent)}.editor-input.invalid{box-shadow:inset 0 0 0 1px var(--base08),0 0 0 2px rgba(200,60,60,0.25);box-shadow:inset 0 0 0 1px var(--base08),0 0 0 2px color-mix(in srgb,var(--base08) 25%,transparent)}.edit-error{color:var(--base08);font-size:11px;margin-left:6px;font-style:italic;white-space:nowrap}.row-actions{position:absolute;top:0;right:24px;z-index:2;display:inline-flex;align-items:center;gap:2px;margin:0;padding:0 2px;background-color:transparent;border-radius:4px;opacity:0;visibility:hidden;pointer-events:none;transition:opacity 0.1s ease}.data-row>.key-value-wrapper>.copy-wrapper{position:absolute;top:0;right:0;z-index:2;width:22px;height:22px;display:flex;align-items:center;justify-content:center;margin:0;padding:0;border:0;background-color:transparent;border-radius:4px;color:var(--je-fg);cursor:pointer;opacity:0;visibility:hidden;pointer-events:none;transition:opacity 0.1s ease}.container:not(.show-copy) .row-actions{right:0}.container:not(.show-copy) .data-row>.key-value-wrapper>.copy-wrapper{display:none}.data-row>.key-value-wrapper:hover .row-actions,.data-row.selected>.key-value-wrapper .row-actions,.data-row>.key-value-wrapper:focus-within .row-actions,.data-row>.key-value-wrapper:hover>.copy-wrapper,.data-row.selected>.key-value-wrapper>.copy-wrapper,.data-row>.key-value-wrapper:focus-within>.copy-wrapper{opacity:1;visibility:visible;pointer-events:auto}.row-actions .row-action{width:22px;height:22px;padding:0;margin:0;background:transparent;border:1px solid transparent;border-radius:4px;color:var(--je-fg);font-size:15px;line-height:1}.row-actions .row-action svg,.copy-wrapper svg{display:block;width:16px;height:16px}.row-actions .row-action:hover{background-color:var(--base02);border-color:var(--base03)}.data-row>.key-value-wrapper>.copy-wrapper:hover{background-color:var(--base02)}.row-actions .row-action:focus-visible,.copy-wrapper:focus-visible{outline:2px solid var(--je-fg);outline-offset:1px}.readonly .row-actions{display:none !important}.data-row .value .type{cursor:pointer}.data-row .value .type:hover{text-decoration:underline}.readonly .data-row .value .type{cursor:default}.readonly .data-row .value .type:hover{text-decoration:none}.row-menu{position:fixed;z-index:10000;min-width:168px;padding:6px;background-color:var(--base00);color:var(--je-fg);border:1px solid var(--base02);border-radius:8px;box-shadow:0 10px 30px rgba(0,0,0,0.35),0 0 0 1px rgba(255,255,255,0.04);font-family:monospace;font-size:13px;letter-spacing:0.3px}.row-menu-item{display:block;width:100%;padding:7px 10px;border:none;border-radius:5px;background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer}.row-menu-item:hover,.row-menu-item:focus-visible{background-color:var(--base02);outline:none}.row-menu-item.danger{color:var(--base08)}.row-menu-separator{height:1px;margin:6px 4px;background-color:var(--base02)}.row-menu-label{padding:7px 10px 4px;color:rgba(127,127,127,0.6);color:color-mix(in srgb,var(--je-fg) 62%,transparent);font-size:11px;text-transform:uppercase;letter-spacing:1px}.row-menu-types{display:flex;flex-wrap:wrap;gap:4px;padding:0 6px 4px}.row-menu-type{padding:4px 7px;border:1px solid var(--base02);border-radius:4px;background:var(--base00);color:inherit;font:inherit;font-size:12px;cursor:pointer}.row-menu-type:hover,.row-menu-type:focus-visible{border-color:var(--je-fg);outline:none}.row-menu-type.active{border-color:var(--je-fg);color:var(--je-fg);font-weight:bold}.load-more{padding:4px 0 2px}.load-more-button{padding:3px 8px;border:1px dashed var(--base02);border-radius:4px;background:transparent;color:var(--je-fg);font:inherit;font-size:12px;cursor:pointer}.load-more-button:hover{border-color:var(--je-fg);background-color:var(--base01)}.toolbar .icon-wrapper:disabled{opacity:0.35;cursor:default}\n';

  // src/history.ts
  var History = class {
    #undo = [];
    #redo = [];
    #limit;
    #current = 0;
    #next = 0;
    constructor(limit = 200) {
      this.#limit = Math.max(1, Math.floor(limit));
    }
    get canUndo() {
      return this.#undo.length > 0;
    }
    get canRedo() {
      return this.#redo.length > 0;
    }
    get size() {
      return this.#undo.length;
    }
    /** Identifier of the current document state. */
    get currentState() {
      return this.#current;
    }
    push(operation) {
      const entry = {
        operation,
        before: this.#current,
        after: ++this.#next
      };
      this.#undo.push(entry);
      if (this.#undo.length > this.#limit) {
        this.#undo.shift();
      }
      this.#redo.length = 0;
      this.#current = entry.after;
    }
    undo() {
      const entry = this.#undo.pop();
      if (!entry) return void 0;
      this.#redo.push(entry);
      this.#current = entry.before;
      return entry.operation;
    }
    redo() {
      const entry = this.#redo.pop();
      if (!entry) return void 0;
      this.#undo.push(entry);
      this.#current = entry.after;
      return entry.operation;
    }
    clear() {
      this.#undo.length = 0;
      this.#redo.length = 0;
      this.#current = 0;
      this.#next = 0;
    }
    setLimit(limit) {
      this.#limit = Math.max(1, Math.floor(limit));
      while (this.#undo.length > this.#limit) {
        this.#undo.shift();
      }
    }
  };

  // src/value.ts
  function isJsonObject(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
  }
  function isContainer(value) {
    return Array.isArray(value) || isJsonObject(value);
  }
  function jsonTypeOf(value) {
    if (value === null) return "null";
    if (Array.isArray(value)) return "array";
    if (isJsonObject(value)) return "object";
    return typeof value;
  }
  function displayTypeOf(value) {
    switch (jsonTypeOf(value)) {
      case "number":
        return Number.isInteger(value) ? "int" : "float";
      case "boolean":
        return "bool";
      default:
        return jsonTypeOf(value);
    }
  }
  function isUrl(value) {
    if (typeof value !== "string") return false;
    if (!/^https?:\/\//i.test(value)) return false;
    try {
      return Boolean(new URL(value));
    } catch {
      return false;
    }
  }
  function assertJsonValue(value, path = "$", seen = /* @__PURE__ */ new Set()) {
    if (value === null) return;
    const type = typeof value;
    if (type === "string" || type === "boolean") return;
    if (type === "number") {
      if (!Number.isFinite(value)) {
        throw new TypeError(`Invalid JSON number at ${path}`);
      }
      return;
    }
    if (type !== "object") {
      throw new TypeError(`Value at ${path} is not JSON serializable`);
    }
    const objectValue = value;
    if (seen.has(objectValue)) {
      throw new TypeError(`Circular or shared reference at ${path}`);
    }
    seen.add(objectValue);
    if (Array.isArray(objectValue)) {
      for (let index = 0; index < objectValue.length; index += 1) {
        assertJsonValue(objectValue[index], `${path}[${index}]`, seen);
      }
    } else {
      const prototype = Object.getPrototypeOf(objectValue);
      if (prototype !== Object.prototype && prototype !== null) {
        throw new TypeError(`Value at ${path} is not a plain JSON object`);
      }
      for (const [key, child] of Object.entries(objectValue)) {
        assertJsonValue(child, `${path}.${key}`, seen);
      }
    }
  }
  function cloneJsonValue(value) {
    if (typeof structuredClone === "function") {
      return structuredClone(value);
    }
    return JSON.parse(JSON.stringify(value));
  }
  var JSON_NUMBER = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/;
  function parseJsonNumber(input) {
    const trimmed = input.trim();
    if (!JSON_NUMBER.test(trimmed)) return null;
    const value = Number(trimmed);
    return Number.isFinite(value) ? value : null;
  }

  // src/json-pointer.ts
  var ARRAY_INDEX = /^(?:0|[1-9]\d*)$/;
  function escapeSegment(segment) {
    return segment.replace(/~/g, "~0").replace(/\//g, "~1");
  }
  function unescapeSegment(segment) {
    return segment.replace(/~1/g, "/").replace(/~0/g, "~");
  }
  function parsePointer(pointer) {
    if (pointer === "") return [];
    if (!pointer.startsWith("/")) {
      throw new Error(`Invalid JSON Pointer "${pointer}": must be empty or start with "/"`);
    }
    return pointer.slice(1).split("/").map(unescapeSegment);
  }
  function childPointer(pointer, segment) {
    return `${pointer}/${escapeSegment(String(segment))}`;
  }
  function parentPointer(pointer) {
    if (pointer === "") {
      throw new Error("The root pointer has no parent");
    }
    const index = pointer.lastIndexOf("/");
    return index <= 0 ? "" : pointer.slice(0, index);
  }
  function lastSegment(pointer) {
    if (pointer === "") {
      throw new Error("The root pointer has no segment");
    }
    return unescapeSegment(pointer.slice(pointer.lastIndexOf("/") + 1));
  }
  function arrayIndex(segment, length, allowEnd) {
    if (segment === "-") {
      if (allowEnd) return length;
      throw new Error('The "-" token is only valid when inserting');
    }
    if (!ARRAY_INDEX.test(segment)) {
      throw new Error(`Invalid array index "${segment}"`);
    }
    const index = Number(segment);
    const maximum = allowEnd ? length : length - 1;
    if (index > maximum) {
      throw new Error(`Array index ${index} is out of bounds`);
    }
    return index;
  }
  function getAt(root, pointer) {
    let current = root;
    for (const segment of parsePointer(pointer)) {
      if (Array.isArray(current)) {
        current = current[arrayIndex(segment, current.length, false)];
        continue;
      }
      if (isJsonObject(current)) {
        if (!Object.prototype.hasOwnProperty.call(current, segment)) {
          throw new Error(`Path "${pointer}" does not exist`);
        }
        current = current[segment];
        continue;
      }
      throw new Error(`Cannot resolve "${pointer}" through a primitive value`);
    }
    return current;
  }

  // src/model.ts
  function defineValue(target, key, value) {
    Object.defineProperty(target, key, {
      value,
      writable: true,
      enumerable: true,
      configurable: true
    });
  }
  var JsonDocument = class {
    #root;
    constructor(root) {
      this.#root = root;
    }
    get root() {
      return this.#root;
    }
    get(pointer) {
      return getAt(this.#root, pointer);
    }
    set(pointer, value) {
      const previous = getAt(this.#root, pointer);
      this.#setRaw(pointer, value);
      return { kind: "set", pointer, value, previous };
    }
    insert(pointer, value) {
      const parent = getAt(this.#root, parentPointer(pointer));
      const key = lastSegment(pointer);
      if (Array.isArray(parent)) {
        const index = arrayIndex(key, parent.length, true);
        parent.splice(index, 0, value);
        return { kind: "insert", pointer: childPointer(parentPointer(pointer), index), value };
      }
      if (isJsonObject(parent)) {
        if (Object.prototype.hasOwnProperty.call(parent, key)) {
          throw new Error(`Key "${key}" already exists`);
        }
        defineValue(parent, key, value);
        return { kind: "insert", pointer, value };
      }
      throw new Error(`Cannot insert into a primitive value at "${parentPointer(pointer)}"`);
    }
    delete(pointer) {
      if (pointer === "") {
        throw new Error("The root value cannot be deleted");
      }
      const value = getAt(this.#root, pointer);
      const parent = getAt(this.#root, parentPointer(pointer));
      const key = lastSegment(pointer);
      if (Array.isArray(parent)) {
        parent.splice(arrayIndex(key, parent.length, false), 1);
        return { kind: "delete", pointer, value };
      }
      if (isJsonObject(parent)) {
        if (!Object.prototype.hasOwnProperty.call(parent, key)) {
          throw new Error(`Key "${key}" does not exist`);
        }
        const index = Object.keys(parent).indexOf(key);
        delete parent[key];
        return { kind: "delete", pointer, value, index };
      }
      throw new Error(`Cannot delete from a primitive value at "${parentPointer(pointer)}"`);
    }
    rename(pointer, nextKey) {
      const parent = parentPointer(pointer);
      const previousKey = lastSegment(pointer);
      this.#renameRaw(parent, previousKey, nextKey);
      return { kind: "rename", parent, previousKey, nextKey };
    }
    apply(operation) {
      switch (operation.kind) {
        case "set":
          this.#setRaw(operation.pointer, operation.value);
          return;
        case "insert":
          this.#insertRaw(operation.pointer, operation.value);
          return;
        case "delete":
          this.#deleteRaw(operation.pointer);
          return;
        case "rename":
          this.#renameRaw(operation.parent, operation.previousKey, operation.nextKey);
          return;
        default:
          return assertNever(operation);
      }
    }
    revert(operation) {
      switch (operation.kind) {
        case "set":
          this.#setRaw(operation.pointer, operation.previous);
          return;
        case "insert":
          this.#deleteRaw(operation.pointer);
          return;
        case "delete":
          this.#insertRaw(operation.pointer, operation.value, operation.index);
          return;
        case "rename":
          this.#renameRaw(operation.parent, operation.nextKey, operation.previousKey);
          return;
        default:
          return assertNever(operation);
      }
    }
    #setRaw(pointer, value) {
      if (pointer === "") {
        this.#root = value;
        return;
      }
      const parent = getAt(this.#root, parentPointer(pointer));
      const key = lastSegment(pointer);
      if (Array.isArray(parent)) {
        parent[arrayIndex(key, parent.length, false)] = value;
        return;
      }
      if (isJsonObject(parent)) {
        if (!Object.prototype.hasOwnProperty.call(parent, key)) {
          throw new Error(`Key "${key}" does not exist`);
        }
        defineValue(parent, key, value);
        return;
      }
      throw new Error(`Cannot set a value on a primitive at "${parentPointer(pointer)}"`);
    }
    #insertRaw(pointer, value, index) {
      if (pointer === "") {
        throw new Error("Cannot insert at the root pointer");
      }
      const parent = getAt(this.#root, parentPointer(pointer));
      const key = lastSegment(pointer);
      if (Array.isArray(parent)) {
        parent.splice(arrayIndex(key, parent.length, true), 0, value);
        return;
      }
      if (isJsonObject(parent)) {
        if (Object.prototype.hasOwnProperty.call(parent, key)) {
          throw new Error(`Key "${key}" already exists`);
        }
        if (index === void 0 || index >= Object.keys(parent).length) {
          defineValue(parent, key, value);
          return;
        }
        this.#insertObjectKeyAt(parent, key, value, index);
        return;
      }
      throw new Error(`Cannot insert into a primitive value`);
    }
    #insertObjectKeyAt(parent, key, value, index) {
      const entries = Object.entries(parent);
      entries.splice(index, 0, [key, value]);
      for (const existingKey of Object.keys(parent)) {
        delete parent[existingKey];
      }
      for (const [entryKey, entryValue] of entries) {
        defineValue(parent, entryKey, entryValue);
      }
    }
    #deleteRaw(pointer) {
      if (pointer === "") {
        throw new Error("The root value cannot be deleted");
      }
      const parent = getAt(this.#root, parentPointer(pointer));
      const key = lastSegment(pointer);
      if (Array.isArray(parent)) {
        parent.splice(arrayIndex(key, parent.length, false), 1);
        return;
      }
      if (isJsonObject(parent)) {
        delete parent[key];
        return;
      }
      throw new Error(`Cannot delete from a primitive value`);
    }
    #renameRaw(parentPointerValue, previousKey, nextKey) {
      if (previousKey === nextKey) return;
      const parent = getAt(this.#root, parentPointerValue);
      if (!isJsonObject(parent)) {
        throw new Error("Only object keys can be renamed");
      }
      if (!Object.prototype.hasOwnProperty.call(parent, previousKey)) {
        throw new Error(`Key "${previousKey}" does not exist`);
      }
      if (Object.prototype.hasOwnProperty.call(parent, nextKey)) {
        throw new Error(`Key "${nextKey}" already exists`);
      }
      this.#rebuildObjectKey(parent, previousKey, nextKey);
    }
    #rebuildObjectKey(parent, previousKey, nextKey) {
      const entries = Object.entries(parent);
      for (const key of Object.keys(parent)) {
        delete parent[key];
      }
      for (const [key, value] of entries) {
        defineValue(parent, key === previousKey ? nextKey : key, value);
      }
    }
  };
  function uniqueKey(parent, base = "newKey") {
    if (!Object.prototype.hasOwnProperty.call(parent, base)) return base;
    let index = 1;
    while (Object.prototype.hasOwnProperty.call(parent, `${base}${index}`)) {
      index += 1;
    }
    return `${base}${index}`;
  }
  function assertNever(value) {
    throw new Error(`Unsupported operation: ${JSON.stringify(value)}`);
  }

  // src/renderer/row.ts
  function span(className, text) {
    const element = document.createElement("span");
    element.className = className;
    if (text !== void 0) element.textContent = text;
    return element;
  }
  var SVG_NS = "http://www.w3.org/2000/svg";
  function strokeIcon(paths) {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", "16");
    svg.setAttribute("height", "16");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.8");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    for (const definition of paths) {
      const path = document.createElementNS(SVG_NS, "path");
      path.setAttribute("d", definition);
      svg.appendChild(path);
    }
    return svg;
  }
  function moreIcon() {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", "16");
    svg.setAttribute("height", "16");
    svg.setAttribute("fill", "currentColor");
    svg.setAttribute("stroke", "none");
    svg.setAttribute("aria-hidden", "true");
    for (const cx of [5, 12, 19]) {
      const circle = document.createElementNS(SVG_NS, "circle");
      circle.setAttribute("cx", String(cx));
      circle.setAttribute("cy", "12");
      circle.setAttribute("r", "2");
      svg.appendChild(circle);
    }
    return svg;
  }
  function actionButton(action, label, icon) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "icon-wrapper row-action";
    button.dataset.action = action;
    button.title = label;
    button.setAttribute("aria-label", label);
    if (icon === "add") {
      button.appendChild(strokeIcon(["M12 5v14", "M5 12h14"]));
    } else {
      button.appendChild(moreIcon());
    }
    return button;
  }
  function formatValue(value) {
    if (typeof value === "string") return `"${value}"`;
    if (value === null) return "null";
    return String(value);
  }
  function createRow(input) {
    const { pointer, key, keyIsIndex, value, level, expanded, childCount } = input;
    const type = jsonTypeOf(value);
    const hasChildren = isContainer(value);
    const isEmpty = hasChildren && childCount === 0;
    const displayType = displayTypeOf(value);
    const element = document.createElement("div");
    element.className = `data-row${hasChildren ? " has-children" : ""}${hasChildren && expanded ? " expanded" : ""}`;
    element.dataset.pointer = pointer;
    element.dataset.level = String(level);
    element.dataset.type = type;
    element.setAttribute("part", "row");
    element.setAttribute("role", "treeitem");
    element.setAttribute("aria-level", String(level + 1));
    element.setAttribute("aria-selected", "false");
    element.tabIndex = -1;
    if (hasChildren) element.setAttribute("aria-expanded", String(expanded));
    element.setAttribute("aria-label", key === null ? "Root value" : `Property ${key}`);
    const wrapper = document.createElement("span");
    wrapper.className = "key-value-wrapper";
    element.appendChild(wrapper);
    const childrenContainer = document.createElement("div");
    childrenContainer.className = "children";
    childrenContainer.setAttribute("role", "group");
    element.appendChild(childrenContainer);
    let expandIcon = null;
    if (hasChildren) {
      const iconWrapper = document.createElement("span");
      iconWrapper.className = "expand-wrapper";
      iconWrapper.dataset.action = "toggle";
      iconWrapper.title = expanded ? "Collapse (Shift+Click to collapse all)" : "Expand (Shift+Click to expand all)";
      expandIcon = span("expand icon clickable");
      iconWrapper.appendChild(expandIcon);
      wrapper.appendChild(iconWrapper);
    } else if (key !== null) {
      const spacer = span("expand-spacer");
      spacer.setAttribute("aria-hidden", "true");
      wrapper.appendChild(spacer);
    }
    let keyElement = null;
    if (key !== null) {
      keyElement = span(`key clickable${keyIsIndex ? " number" : ""}`, key);
      keyElement.dataset.role = "key";
      keyElement.title = "Double-click to rename";
      wrapper.appendChild(keyElement);
      const colon = span("colon", ":");
      wrapper.appendChild(colon);
    }
    let valueElement = null;
    let valueWrapper = null;
    let typeElement = null;
    let itemsSize = null;
    if (hasChildren) {
      wrapper.appendChild(span("opening-parenthesis", type === "array" ? "[" : "{"));
      wrapper.appendChild(span("ellipsis clickable", "..."));
      wrapper.appendChild(span("closing-parenthesis", type === "array" ? "]" : "}"));
      itemsSize = span("items-size", `${childCount} item${childCount === 1 ? "" : "s"}`);
      wrapper.appendChild(itemsSize);
    } else {
      if (displayType !== "null") {
        typeElement = span("type", displayType);
        typeElement.dataset.role = "type";
      }
      valueWrapper = document.createElement("span");
      valueWrapper.className = `value ${displayType}`;
      valueWrapper.setAttribute("part", "value");
      if (typeElement) valueWrapper.appendChild(typeElement);
      valueElement = span("value-data", formatValue(value));
      valueElement.dataset.role = "value";
      valueElement.title = type === "boolean" ? "Click to toggle" : "Click to edit";
      valueWrapper.appendChild(valueElement);
      wrapper.appendChild(valueWrapper);
      if (isUrl(value)) {
        const link = document.createElement("a");
        link.className = "icon-wrapper link-icon-wrapper";
        link.href = value;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.title = "Open URL in a new tab";
        link.setAttribute("aria-label", "Open URL in a new tab");
        link.appendChild(span("link icon", "\u2197"));
        wrapper.appendChild(link);
      }
    }
    const actions = document.createElement("span");
    actions.className = "row-actions";
    if (hasChildren) {
      actions.appendChild(actionButton("add", type === "array" ? "Add item" : "Add property", "add"));
    }
    actions.appendChild(actionButton("menu", "Actions", "more"));
    wrapper.appendChild(actions);
    const copyWrapper = document.createElement("button");
    copyWrapper.type = "button";
    copyWrapper.className = "icon-wrapper copy-wrapper";
    copyWrapper.dataset.action = "copy";
    copyWrapper.title = "Copy value";
    copyWrapper.setAttribute("aria-label", "Copy value");
    copyWrapper.appendChild(
      strokeIcon([
        "M9 9h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V11a2 2 0 0 1 2-2Z",
        "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"
      ])
    );
    wrapper.appendChild(copyWrapper);
    return {
      element,
      pointer,
      key,
      keyIsIndex,
      level,
      value,
      type,
      hasChildren,
      isEmpty,
      childCount,
      expanded,
      materialized: false,
      renderedChildren: 0,
      entryKeys: null,
      keyElement,
      valueElement,
      valueWrapper,
      typeElement,
      expandIcon,
      itemsSize,
      keyValueWrapper: wrapper,
      childrenContainer,
      rowClosing: null,
      loadMore: null,
      children: []
    };
  }

  // src/renderer/toolbar.ts
  function iconButton(iconClass, title, label) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "icon-wrapper";
    button.title = title;
    button.setAttribute("aria-label", label);
    const icon = document.createElement("span");
    icon.className = `icon ${iconClass}`;
    icon.setAttribute("aria-hidden", "true");
    button.appendChild(icon);
    return button;
  }
  function historyIcon(direction) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", "16");
    svg.setAttribute("height", "16");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    const paths = direction === "undo" ? ["M7 5 3 9l4 4", "M3 9h9a4 4 0 0 1 0 8h-2"] : ["M17 5l4 4-4 4", "M21 9h-9a4 4 0 0 0 0 8h2"];
    for (const definition of paths) {
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", definition);
      svg.appendChild(path);
    }
    return svg;
  }
  function toolbarGroup(...children) {
    const group = document.createElement("div");
    group.className = "toolbar-group";
    group.append(...children);
    return group;
  }
  var Toolbar = class {
    element;
    #callbacks;
    #state;
    #searchInput;
    #searchCount;
    #prevButton;
    #nextButton;
    #infoIcon;
    #infoButton;
    #undoButton;
    #redoButton;
    #resetButton;
    #outdentButton;
    constructor(state, callbacks) {
      this.#state = { ...state };
      this.#callbacks = callbacks;
      const toolbar = document.createElement("div");
      toolbar.className = "toolbar";
      toolbar.setAttribute("part", "toolbar");
      this.element = toolbar;
      const options = document.createElement("div");
      options.className = "options";
      toolbar.appendChild(options);
      this.#undoButton = document.createElement("button");
      this.#undoButton.type = "button";
      this.#undoButton.className = "icon-wrapper";
      this.#undoButton.title = "Undo (Ctrl+Z)";
      this.#undoButton.setAttribute("aria-label", "Undo");
      this.#undoButton.dataset.toolbar = "undo";
      this.#undoButton.appendChild(historyIcon("undo"));
      this.#undoButton.addEventListener("click", () => this.#callbacks.onUndo());
      this.#redoButton = document.createElement("button");
      this.#redoButton.type = "button";
      this.#redoButton.className = "icon-wrapper";
      this.#redoButton.title = "Redo (Ctrl+Shift+Z)";
      this.#redoButton.setAttribute("aria-label", "Redo");
      this.#redoButton.dataset.toolbar = "redo";
      this.#redoButton.appendChild(historyIcon("redo"));
      this.#redoButton.addEventListener("click", () => this.#callbacks.onRedo());
      options.appendChild(toolbarGroup(this.#undoButton, this.#redoButton));
      const expandButton = iconButton("plus", "Expand one level", "Expand one level");
      expandButton.dataset.toolbar = "expand";
      expandButton.addEventListener("click", () => {
        this.#callbacks.onExpandedChange(this.#state.expanded + 1);
      });
      const collapseButton = iconButton("minus", "Collapse one level", "Collapse one level");
      collapseButton.dataset.toolbar = "collapse";
      collapseButton.addEventListener("click", () => {
        this.#callbacks.onExpandedChange(Math.max(0, this.#state.expanded - 1));
      });
      options.appendChild(toolbarGroup(expandButton, collapseButton));
      const indentButton = iconButton("indent", "Increase indent", "Increase indent");
      indentButton.dataset.toolbar = "indent";
      indentButton.addEventListener("click", () => {
        this.#callbacks.onIndentChange(this.#state.indent + 1);
      });
      this.#outdentButton = iconButton("outdent", "Decrease indent", "Decrease indent");
      this.#outdentButton.dataset.toolbar = "outdent";
      this.#outdentButton.addEventListener("click", () => {
        this.#callbacks.onIndentChange(Math.max(0, this.#state.indent - 1));
      });
      options.appendChild(toolbarGroup(indentButton, this.#outdentButton));
      this.#infoButton = iconButton("info", "Toggle details", "Toggle details");
      this.#infoButton.dataset.toolbar = "details";
      options.appendChild(toolbarGroup(this.#infoButton));
      this.#infoIcon = this.#infoButton.firstElementChild;
      this.#infoButton.addEventListener("click", () => {
        this.#callbacks.onShowDetailsChange(!this.#state.showDetails);
      });
      const searchWrapper = document.createElement("div");
      searchWrapper.className = "search-wrapper";
      toolbar.appendChild(searchWrapper);
      const searchIcon = document.createElement("span");
      searchIcon.className = "icon search";
      searchIcon.setAttribute("aria-hidden", "true");
      searchWrapper.appendChild(searchIcon);
      this.#searchInput = document.createElement("input");
      this.#searchInput.className = "search-input";
      this.#searchInput.placeholder = "Search";
      this.#searchInput.setAttribute("aria-label", "Search keys and values");
      this.#searchInput.addEventListener("input", () => {
        this.#callbacks.onSearch(this.#searchInput.value);
      });
      this.#searchInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          this.#callbacks.onNavigate(event.shiftKey ? -1 : 1);
        } else if (event.key === "Escape") {
          this.#searchInput.value = "";
          this.#callbacks.onSearch("");
        }
      });
      searchWrapper.appendChild(this.#searchInput);
      this.#searchCount = document.createElement("span");
      this.#searchCount.className = "search-count";
      this.#searchCount.setAttribute("aria-live", "polite");
      searchWrapper.appendChild(this.#searchCount);
      this.#prevButton = document.createElement("button");
      this.#prevButton.type = "button";
      this.#prevButton.className = "search-button search-nav prev";
      this.#prevButton.title = "Previous match";
      this.#prevButton.setAttribute("aria-label", "Previous match");
      this.#prevButton.textContent = "\u2039";
      this.#prevButton.addEventListener("click", () => this.#callbacks.onNavigate(-1));
      searchWrapper.appendChild(this.#prevButton);
      this.#nextButton = document.createElement("button");
      this.#nextButton.type = "button";
      this.#nextButton.className = "search-button search-nav next";
      this.#nextButton.title = "Next match (Enter)";
      this.#nextButton.setAttribute("aria-label", "Next match");
      this.#nextButton.textContent = "\u203A";
      this.#nextButton.addEventListener("click", () => this.#callbacks.onNavigate(1));
      searchWrapper.appendChild(this.#nextButton);
      const resetButton = iconButton("refresh", "Reset to initial data", "Reset to initial data");
      resetButton.dataset.toolbar = "reset";
      resetButton.addEventListener("click", () => this.#callbacks.onReset());
      this.#resetButton = resetButton;
      const footer = toolbarGroup(resetButton);
      footer.classList.add("toolbar-footer");
      toolbar.appendChild(footer);
      this.#renderState();
    }
    setState(next) {
      this.#state = { ...this.#state, ...next };
      this.#renderState();
    }
    get state() {
      return { ...this.#state };
    }
    setSearchInfo({ current, total }) {
      if (total > 0) {
        this.#searchCount.textContent = current >= 0 ? `${current + 1}/${total}` : `${total} match${total === 1 ? "" : "es"}`;
      } else {
        this.#searchCount.textContent = "";
      }
      const disabled = total <= 0;
      this.#prevButton.disabled = disabled;
      this.#nextButton.disabled = disabled;
    }
    setSearchTerm(term) {
      if (this.#searchInput.value !== term) {
        this.#searchInput.value = term;
      }
    }
    #renderState() {
      this.#undoButton.disabled = !this.#state.canUndo;
      this.#redoButton.disabled = !this.#state.canRedo;
      this.#resetButton.disabled = this.#state.readonly;
      this.#outdentButton.disabled = this.#state.indent <= 0;
      this.#infoIcon.classList.toggle("active", this.#state.showDetails);
      this.#infoButton.setAttribute("aria-pressed", String(this.#state.showDetails));
    }
  };

  // src/renderer/renderer.ts
  var TYPE_CHOICES = ["string", "number", "boolean", "null", "object", "array"];
  var Renderer = class {
    #shadowRoot;
    #container;
    #content;
    #callbacks;
    #options;
    #root = void 0;
    #rows = /* @__PURE__ */ new Map();
    #explicitExpanded = /* @__PURE__ */ new Map();
    #selected = null;
    #editing = null;
    #menu = null;
    #menuCleanup = null;
    #toolbar = null;
    #canUndo = false;
    #canRedo = false;
    #searchTerm = "";
    #searchMatches = [];
    #currentMatch = -1;
    constructor(shadowRoot, options, callbacks) {
      this.#shadowRoot = shadowRoot;
      this.#options = { ...options };
      this.#callbacks = callbacks;
      const container = document.createElement("div");
      container.className = "container";
      container.setAttribute("part", "container");
      this.#container = container;
      const content = document.createElement("div");
      content.className = "editor-content";
      content.setAttribute("part", "content");
      content.setAttribute("role", "tree");
      content.setAttribute("aria-label", "JSON editor");
      this.#content = content;
      container.appendChild(content);
      shadowRoot.appendChild(container);
      container.addEventListener("click", this.#handleClick);
      container.addEventListener("dblclick", this.#handleDoubleClick);
      container.addEventListener("keydown", this.#handleKeyDown);
      container.addEventListener("focusin", this.#handleFocusIn);
      this.#applyOptions();
    }
    // -------------------------------------------------------------------------
    // Public API used by the custom element
    // -------------------------------------------------------------------------
    setOptions(options) {
      this.#options = { ...options };
      this.#applyOptions();
    }
    setRoot(root) {
      this.#root = root;
    }
    setHistoryState(canUndo, canRedo) {
      this.#canUndo = canUndo;
      this.#canRedo = canRedo;
      this.#toolbar?.setState({ canUndo, canRedo });
    }
    setData(root, preserveExpanded) {
      this.#root = root;
      this.#selected = null;
      if (!preserveExpanded) {
        this.#explicitExpanded.clear();
      }
      this.#searchTerm = "";
      this.#searchMatches = [];
      this.#currentMatch = -1;
      this.#toolbar?.setSearchTerm("");
      this.#toolbar?.setSearchInfo({ current: -1, total: 0 });
      this.render();
    }
    render() {
      const active = this.#shadowRoot.activeElement;
      const restoreFocus = active !== null && this.#content.contains(active) && this.#editing === null;
      this.#cancelEdit();
      this.#closeMenu();
      this.#clearHighlights();
      this.#rows.clear();
      this.#content.replaceChildren();
      if (this.#root === void 0) {
        this.#selected = null;
        const empty = document.createElement("div");
        empty.className = "empty-state";
        empty.textContent = "No JSON data";
        this.#content.appendChild(empty);
        this.#syncToolbar();
        return;
      }
      if (this.#selected !== null && !this.#pointExists(this.#selected)) {
        this.#selected = null;
      }
      const rootRow = this.#createRow("", null, false, this.#root, 0);
      this.#content.appendChild(rootRow.element);
      if (rootRow.hasChildren && rootRow.expanded) {
        this.#materialize(rootRow);
      }
      this.#syncTail(rootRow);
      if (this.#selected !== null) {
        const row = this.#rows.get(this.#selected);
        if (row) {
          this.#applySelectionClasses(row, true);
        } else {
          this.#selected = null;
        }
      }
      if (this.#selected === null) {
        rootRow.element.tabIndex = 0;
      }
      if (restoreFocus) {
        const focusRow = this.#selected !== null ? this.#rows.get(this.#selected) : rootRow;
        focusRow?.element.focus({ preventScroll: true });
      }
      if (this.#searchTerm) {
        this.search(this.#searchTerm, false);
      }
      this.#syncToolbar();
    }
    refreshRow(pointer) {
      if (this.#root === void 0) return;
      const row = this.#rows.get(pointer);
      if (!row) {
        this.render();
        return;
      }
      const parent = row.element.parentElement;
      if (!parent) {
        this.render();
        return;
      }
      const active = this.#shadowRoot.activeElement;
      const restoreFocus = active !== null && row.element.contains(active);
      this.#removeDescendants(row);
      const value = getAt(this.#root, pointer);
      const nextRow = this.#createRow(pointer, row.key, row.keyIsIndex, value, row.level);
      parent.replaceChild(nextRow.element, row.element);
      if (nextRow.hasChildren && nextRow.expanded) {
        this.#materialize(nextRow);
      }
      this.#syncTail(nextRow);
      if (restoreFocus) {
        const focusRow = this.#selected !== null ? this.#rows.get(this.#selected) : nextRow;
        focusRow?.element.focus({ preventScroll: true });
      }
      if (this.#searchTerm) {
        this.search(this.#searchTerm, false);
      }
      this.#syncToolbar();
    }
    updateLeafRow(pointer) {
      if (this.#root === void 0) return;
      const row = this.#rows.get(pointer);
      if (!row) {
        if (this.#searchTerm) this.search(this.#searchTerm, false);
        return;
      }
      const value = getAt(this.#root, pointer);
      const nextType = jsonTypeOf(value);
      if (isContainer(value) || row.type !== nextType || isUrl(row.value) !== isUrl(value)) {
        this.refreshRow(pointer);
        return;
      }
      row.value = value;
      row.type = nextType;
      const displayType = displayTypeOf(value);
      if (row.valueWrapper) {
        row.valueWrapper.className = `value ${displayType}`;
      }
      if (row.valueElement) {
        row.valueElement.textContent = formatValue(value);
      }
      if (row.typeElement) {
        row.typeElement.textContent = displayType;
      }
      if (this.#searchTerm) {
        this.search(this.#searchTerm, false);
      }
    }
    setSelection(pointer, { focus = false, emit = true } = {}) {
      const next = pointer !== null && this.#rows.has(pointer) ? pointer : null;
      if (this.#selected === next) {
        if (next !== null) {
          const row = this.#rows.get(next);
          if (row) {
            this.#applySelectionClasses(row, true);
            if (focus) row.element.focus({ preventScroll: true });
          }
        }
        return;
      }
      if (this.#selected !== null) {
        const previous = this.#rows.get(this.#selected);
        if (previous) this.#applySelectionClasses(previous, false);
      }
      this.#selected = next;
      if (next !== null) {
        const row = this.#rows.get(next);
        if (row) {
          this.#applySelectionClasses(row, true);
          if (focus) row.element.focus({ preventScroll: true });
        }
      }
      if (emit) this.#callbacks.onSelect(next);
    }
    get selection() {
      return this.#selected;
    }
    beginEditValue(pointer) {
      if (this.#options.readonly) return;
      const row = this.#rows.get(pointer);
      if (!row || row.hasChildren || !row.valueElement) return;
      this.setSelection(pointer, { focus: false });
      if (row.type === "boolean") {
        this.#callbacks.onCommitValue(pointer, !row.value);
        return;
      }
      if (row.type === "null") {
        this.#openTypeMenu(row, row.valueElement);
        return;
      }
      this.#cancelEdit();
      const multiline = row.type === "string";
      const input = this.#createInput("value", String(row.value), `Edit value at ${pointer || "root"}`, multiline);
      row.valueElement.style.display = "none";
      row.valueElement.after(input);
      row.element.classList.add("editing");
      this.#editing = {
        row,
        input,
        mode: "value",
        original: row.valueElement,
        settled: false,
        error: null
      };
      input.addEventListener("keydown", this.#handleEditKeyDown);
      input.addEventListener("blur", this.#handleEditBlur);
      input.addEventListener("input", this.#handleEditInput);
      this.#adjustInputSize(input);
      input.focus();
      if (input instanceof HTMLTextAreaElement && input.value.length > 80) {
        input.setSelectionRange(input.value.length, input.value.length);
      } else {
        input.select();
      }
    }
    beginEditKey(pointer) {
      if (this.#options.readonly) return;
      const row = this.#rows.get(pointer);
      if (!row || row.key === null || row.keyIsIndex || !row.keyElement) return;
      this.setSelection(pointer, { focus: false });
      this.#cancelEdit();
      const input = this.#createInput("key", row.key, `Rename property ${row.key}`);
      row.keyElement.style.display = "none";
      row.keyElement.after(input);
      row.element.classList.add("editing");
      this.#editing = {
        row,
        input,
        mode: "key",
        original: row.keyElement,
        settled: false,
        error: null
      };
      input.addEventListener("keydown", this.#handleEditKeyDown);
      input.addEventListener("blur", this.#handleEditBlur);
      input.addEventListener("input", this.#handleEditInput);
      this.#adjustInputSize(input);
      input.focus();
      input.select();
    }
    expandTo(pointer) {
      this.#expandTo(pointer);
    }
    resetExpansion() {
      this.#explicitExpanded.clear();
    }
    search(term, scroll = true) {
      this.#searchTerm = term.trim();
      this.#toolbar?.setSearchTerm(term);
      this.#clearHighlights();
      if (!this.#searchTerm) {
        this.#searchMatches = [];
        this.#currentMatch = -1;
        this.#toolbar?.setSearchTerm("");
        this.#toolbar?.setSearchInfo({ current: -1, total: 0 });
        return;
      }
      if (this.#root === void 0) return;
      const matches = this.#collectMatches(this.#root, this.#searchTerm);
      this.#searchMatches = matches;
      for (const match of matches) {
        this.#expandTo(match.pointer);
        this.#highlightMatch(match);
      }
      this.#currentMatch = -1;
      this.#updateCurrentMatch(scroll);
      this.#toolbar?.setSearchInfo({ current: this.#currentMatch, total: matches.length });
    }
    navigateSearch(direction) {
      if (this.#searchMatches.length === 0) return;
      if (this.#currentMatch < 0) {
        this.#currentMatch = direction > 0 ? 0 : this.#searchMatches.length - 1;
      } else {
        this.#currentMatch = (this.#currentMatch + direction + this.#searchMatches.length) % this.#searchMatches.length;
      }
      this.#updateCurrentMatch(true);
      this.#toolbar?.setSearchInfo({
        current: this.#currentMatch,
        total: this.#searchMatches.length
      });
    }
    destroy() {
      this.#cancelEdit();
      this.#closeMenu();
    }
    // -------------------------------------------------------------------------
    // Options, toolbar and classes
    // -------------------------------------------------------------------------
    #applyOptions() {
      const options = this.#options;
      this.#container.classList.toggle("show-size", options.showSize);
      this.#container.classList.toggle("show-data-types", options.showDataTypes);
      this.#container.classList.toggle("show-copy", options.showCopy);
      this.#container.classList.toggle("show-link", options.showLink);
      this.#container.classList.toggle("show-line-breaks", options.showLineBreaks);
      this.#container.classList.toggle("hide-indent-guides", !options.showIndentGuides);
      this.#container.classList.toggle("readonly", options.readonly);
      this.#container.classList.remove("expand-icon-arrow", "expand-icon-square", "expand-icon-circle");
      this.#container.classList.add(`expand-icon-${options.expandIconType}`);
      this.#container.style.setProperty("--indent-step", `${Math.max(0, options.indent) * 5}px`);
      if (options.readonly) {
        this.#cancelEdit();
        this.#closeMenu();
      }
      this.#syncToolbar();
    }
    #syncToolbar() {
      if (!this.#options.showToolbar) {
        this.#closeMenu();
        if (this.#toolbar) {
          this.#toolbar.element.remove();
          this.#toolbar = null;
        }
        return;
      }
      if (!this.#toolbar) {
        this.#toolbar = new Toolbar(
          {
            indent: this.#options.indent,
            expanded: this.#numericExpanded(),
            showDetails: this.#options.showDataTypes || this.#options.showSize,
            canUndo: this.#canUndo,
            canRedo: this.#canRedo,
            readonly: this.#options.readonly
          },
          {
            onUndo: this.#callbacks.onUndo,
            onRedo: this.#callbacks.onRedo,
            onReset: this.#callbacks.onReset,
            onExpandedChange: this.#callbacks.onExpandedChange,
            onIndentChange: this.#callbacks.onIndentChange,
            onShowDetailsChange: this.#callbacks.onShowDetailsChange,
            onSearch: (term) => this.search(term),
            onNavigate: (direction) => this.navigateSearch(direction)
          }
        );
        this.#container.insertBefore(this.#toolbar.element, this.#content);
      }
      this.#toolbar.setState({
        indent: this.#options.indent,
        expanded: this.#numericExpanded(),
        showDetails: this.#options.showDataTypes || this.#options.showSize,
        canUndo: this.#canUndo,
        canRedo: this.#canRedo,
        readonly: this.#options.readonly
      });
      this.#toolbar.setSearchTerm(this.#searchTerm);
      this.#toolbar.setSearchInfo({
        current: this.#currentMatch,
        total: this.#searchMatches.length
      });
    }
    #numericExpanded() {
      if (typeof this.#options.expanded === "number") return this.#options.expanded;
      return this.#options.expanded ? this.#maxLevel() : 0;
    }
    #maxLevel() {
      let maximum = 0;
      for (const row of this.#rows.values()) {
        maximum = Math.max(maximum, row.level);
      }
      return maximum;
    }
    // -------------------------------------------------------------------------
    // Row creation and lazy materialization
    // -------------------------------------------------------------------------
    #createRow(pointer, key, keyIsIndex, value, level) {
      const hasChildren = isContainer(value);
      const childCount = hasChildren ? Array.isArray(value) ? value.length : Object.keys(value).length : 0;
      const isEmpty = hasChildren && childCount === 0;
      const expanded = this.#isExpanded(pointer, level, hasChildren, isEmpty);
      const row = createRow({
        pointer,
        key,
        keyIsIndex,
        value,
        level,
        expanded,
        childCount
      });
      this.#rows.set(pointer, row);
      return row;
    }
    #isExpanded(pointer, level, hasChildren, isEmpty) {
      if (!hasChildren) return false;
      const explicit = this.#explicitExpanded.get(pointer);
      if (explicit !== void 0) return explicit;
      if (isEmpty && !this.#options.expandEmpty) return false;
      return this.#options.expanded === true || typeof this.#options.expanded === "number" && level < this.#options.expanded;
    }
    #materialize(row) {
      if (!row.hasChildren || row.materialized) return;
      row.materialized = true;
      this.#appendChildren(row, this.#chunkSize());
    }
    #appendChildren(row, count) {
      if (!row.hasChildren) return;
      const container = row.value;
      if (!isContainer(container)) return;
      if (!row.entryKeys) {
        row.entryKeys = Array.isArray(container) ? container.map((_, index) => String(index)) : Object.keys(container);
      }
      const limit = Math.min(row.entryKeys.length, row.renderedChildren + Math.max(1, count));
      for (let index = row.renderedChildren; index < limit; index += 1) {
        const key = row.entryKeys[index];
        const value = Array.isArray(container) ? container[Number(key)] : container[key];
        const child = this.#createRow(childPointer(row.pointer, key), key, Array.isArray(container), value, row.level + 1);
        row.children.push(child);
        this.#insertChild(row, child.element);
        if (child.hasChildren && child.expanded) {
          this.#materialize(child);
        }
      }
      row.renderedChildren = limit;
      this.#syncTail(row);
    }
    #insertChild(row, element) {
      row.childrenContainer.insertBefore(element, row.loadMore);
    }
    #syncTail(row) {
      const total = row.entryKeys?.length ?? row.childCount;
      const remaining = total - row.renderedChildren;
      if (row.expanded && row.hasChildren && remaining > 0) {
        if (!row.loadMore) {
          row.loadMore = document.createElement("div");
          row.loadMore.className = "load-more";
          const button2 = document.createElement("button");
          button2.type = "button";
          button2.className = "load-more-button";
          button2.addEventListener("click", (event) => {
            event.stopPropagation();
            this.#appendChildren(row, this.#chunkSize());
          });
          row.loadMore.appendChild(button2);
        }
        const button = row.loadMore.querySelector("button");
        if (button) {
          button.textContent = `Show ${Math.min(this.#chunkSize(), remaining)} more of ${total}`;
        }
        row.childrenContainer.appendChild(row.loadMore);
      } else if (row.loadMore) {
        row.loadMore.remove();
        row.loadMore = null;
      }
      if (row.expanded && row.hasChildren) {
        if (!row.rowClosing) {
          row.rowClosing = document.createElement("span");
          row.rowClosing.className = "closing-parenthesis";
          row.rowClosing.dataset.role = "row-closing";
        }
        row.rowClosing.textContent = row.type === "array" ? "]" : "}";
        row.element.appendChild(row.rowClosing);
      } else if (row.rowClosing) {
        row.rowClosing.remove();
        row.rowClosing = null;
      }
    }
    #chunkSize() {
      return Math.max(1, Math.floor(this.#options.arrayChunkSize));
    }
    #removeDescendants(row) {
      for (const child of row.children) {
        this.#removeDescendants(child);
        this.#rows.delete(child.pointer);
      }
      row.children = [];
    }
    // -------------------------------------------------------------------------
    // Expand / collapse
    // -------------------------------------------------------------------------
    #toggle(row, deep = false) {
      if (!row.hasChildren) return;
      const next = !row.expanded;
      if (deep) {
        this.#setExpandedDeep(row, next);
      } else {
        this.#explicitExpanded.set(row.pointer, next);
        this.#applyExpanded(row, next, true);
      }
    }
    #applyExpanded(row, expanded, emit) {
      row.expanded = expanded;
      row.element.classList.toggle("expanded", expanded);
      row.element.setAttribute("aria-expanded", String(expanded));
      const iconWrapper = row.expandIcon?.parentElement;
      if (iconWrapper) {
        iconWrapper.title = expanded ? "Collapse (Shift+Click to collapse all)" : "Expand (Shift+Click to expand all)";
      }
      if (expanded) {
        this.#materialize(row);
      }
      this.#syncTail(row);
      if (emit) this.#callbacks.onToggle(row.pointer, expanded);
    }
    #setExpandedDeep(row, expanded) {
      this.#explicitExpanded.set(row.pointer, expanded);
      this.#applyExpanded(row, expanded, false);
      for (const child of [...row.children]) {
        if (child.hasChildren) this.#setExpandedDeep(child, expanded);
      }
    }
    #expandTo(pointer) {
      let current = "";
      for (const segment of parsePointer(pointer)) {
        const row = this.#rows.get(current);
        if (!row || !row.hasChildren) return;
        this.#explicitExpanded.set(current, true);
        if (!row.expanded) {
          this.#applyExpanded(row, true, false);
        } else {
          this.#materialize(row);
        }
        this.#ensureChildRendered(row, segment);
        current = childPointer(current, segment);
      }
    }
    #ensureChildRendered(row, segment) {
      if (!row.entryKeys) this.#materialize(row);
      const index = row.entryKeys?.indexOf(segment) ?? -1;
      if (index < 0) return;
      while (row.renderedChildren <= index) {
        const before = row.renderedChildren;
        this.#appendChildren(row, this.#chunkSize());
        if (row.renderedChildren === before) return;
      }
    }
    // -------------------------------------------------------------------------
    // Selection and keyboard navigation
    // -------------------------------------------------------------------------
    #applySelectionClasses(row, selected) {
      row.element.classList.toggle("selected", selected);
      row.element.setAttribute("aria-selected", String(selected));
      row.element.tabIndex = selected ? 0 : -1;
    }
    #visibleRows() {
      const result = [];
      const root = this.#rows.get("");
      if (!root) return result;
      const walk = (row) => {
        result.push(row);
        if (row.expanded) row.children.forEach(walk);
      };
      walk(root);
      return result;
    }
    #moveSelection(delta, from = this.#selected) {
      const rows = this.#visibleRows();
      if (rows.length === 0) return;
      const index = rows.findIndex((row) => row.pointer === from);
      const nextIndex = index === -1 ? 0 : Math.min(Math.max(index + delta, 0), rows.length - 1);
      this.setSelection(rows[nextIndex].pointer, { focus: true });
    }
    #focusRelative(pointer, delta, startEditing) {
      const rows = this.#visibleRows();
      const index = rows.findIndex((row) => row.pointer === pointer);
      if (index === -1) return;
      const next = rows[index + delta];
      if (!next) return;
      this.setSelection(next.pointer, { focus: true });
      if (startEditing && !next.hasChildren && (next.type === "string" || next.type === "number")) {
        this.beginEditValue(next.pointer);
      }
    }
    #handleFocusIn = (event) => {
      if (this.#editing) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const rowElement = target.closest(".data-row");
      if (!rowElement || rowElement.dataset.pointer === void 0) return;
      if (this.#menu && this.#menu.contains(target)) return;
      const pointer = rowElement.dataset.pointer;
      if (pointer !== this.#selected) {
        this.setSelection(pointer, { emit: true });
      }
    };
    #handleKeyDown = (event) => {
      if (this.#editing) return;
      if (event.defaultPrevented) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest("input, textarea, button, select, a")) return;
      if (this.#menu?.contains(target)) return;
      const rowElement = target.closest(".data-row");
      if (!rowElement || rowElement.dataset.pointer === void 0) return;
      const row = this.#rows.get(rowElement.dataset.pointer);
      if (!row) return;
      const command = event.metaKey || event.ctrlKey;
      if (command && event.key.toLowerCase() === "z") {
        event.preventDefault();
        if (event.shiftKey) this.#callbacks.onRedo();
        else this.#callbacks.onUndo();
        return;
      }
      if (command && event.key.toLowerCase() === "y") {
        event.preventDefault();
        this.#callbacks.onRedo();
        return;
      }
      if (command) return;
      switch (event.key) {
        case "ArrowDown":
          event.preventDefault();
          this.#moveSelection(1, row.pointer);
          return;
        case "ArrowUp":
          event.preventDefault();
          this.#moveSelection(-1, row.pointer);
          return;
        case "ArrowRight":
          event.preventDefault();
          if (!row.hasChildren) return;
          if (!row.expanded) {
            this.#explicitExpanded.set(row.pointer, true);
            this.#applyExpanded(row, true, true);
          } else if (row.children.length > 0) {
            this.setSelection(row.children[0].pointer, { focus: true });
          }
          return;
        case "ArrowLeft":
          event.preventDefault();
          if (row.hasChildren && row.expanded) {
            this.#explicitExpanded.set(row.pointer, false);
            this.#applyExpanded(row, false, true);
          } else if (row.pointer !== "") {
            const parent = parentPointer(row.pointer);
            if (this.#rows.has(parent)) this.setSelection(parent, { focus: true });
          }
          return;
        case "Enter":
          event.preventDefault();
          if (row.hasChildren) this.#toggle(row);
          else this.beginEditValue(row.pointer);
          return;
        case " ":
          event.preventDefault();
          if (row.hasChildren) this.#toggle(row);
          return;
        case "F2":
          event.preventDefault();
          this.beginEditKey(row.pointer);
          return;
        case "Delete":
          event.preventDefault();
          if (!this.#options.readonly && row.pointer !== "") this.#callbacks.onDelete(row.pointer);
          return;
        case "+":
          event.preventDefault();
          if (!this.#options.readonly && row.hasChildren) this.#callbacks.onAddChild(row.pointer);
          return;
        case "Escape":
          this.#closeMenu();
          return;
        default:
          return;
      }
    };
    // -------------------------------------------------------------------------
    // Pointer interactions and row menu
    // -------------------------------------------------------------------------
    #handleClick = (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest("a")) return;
      const rowElement = target.closest(".data-row");
      if (!rowElement || rowElement.dataset.pointer === void 0) return;
      const row = this.#rows.get(rowElement.dataset.pointer);
      if (!row) return;
      const actionElement = target.closest("[data-action]");
      const action = actionElement?.dataset.action;
      if (action) {
        event.preventDefault();
        if (action === "toggle") {
          this.setSelection(row.pointer, { focus: true });
          this.#toggle(row, event.shiftKey);
        } else if (action === "add") {
          this.setSelection(row.pointer, { focus: true });
          this.#callbacks.onAddChild(row.pointer);
        } else if (action === "copy") {
          void this.#copyRow(row);
        } else if (action === "menu" && actionElement) {
          this.setSelection(row.pointer, { focus: true });
          this.#openMenu(row, actionElement);
        }
        return;
      }
      if (target.closest('[data-role="type"]')) {
        this.setSelection(row.pointer, { focus: true });
        if (!this.#options.readonly) this.#openTypeMenu(row, target);
        return;
      }
      if (target.closest('[data-role="value"]')) {
        const wasSelected = this.#selected === row.pointer;
        this.setSelection(row.pointer, { focus: true });
        if (!this.#options.readonly) {
          if (row.type === "boolean" && !wasSelected) return;
          this.beginEditValue(row.pointer);
        }
        return;
      }
      this.setSelection(row.pointer, { focus: true });
    };
    #handleDoubleClick = (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const rowElement = target.closest(".data-row");
      if (!rowElement || rowElement.dataset.pointer === void 0) return;
      const row = this.#rows.get(rowElement.dataset.pointer);
      if (!row) return;
      if (target.closest('[data-role="key"]')) {
        event.preventDefault();
        this.beginEditKey(row.pointer);
        return;
      }
      if (target.closest('[data-role="value"]')) {
        event.preventDefault();
        if (row.type !== "boolean" && row.type !== "null") {
          this.beginEditValue(row.pointer);
        }
        return;
      }
      if (row.hasChildren && !target.closest("button, a, [data-action], .expand, .ellipsis")) {
        event.preventDefault();
        this.#toggle(row);
      }
    };
    #openTypeMenu(row, anchor) {
      if (this.#options.readonly) return;
      this.#openMenu(row, anchor, true);
    }
    #openMenu(row, anchor, typeSectionOnly = false) {
      this.#closeMenu();
      const menu = document.createElement("div");
      menu.className = "row-menu";
      menu.setAttribute("role", "menu");
      menu.dataset.pointer = row.pointer;
      if (!typeSectionOnly) {
        if (row.pointer !== "") {
          this.#addMenuItem(menu, "Duplicate", () => this.#callbacks.onDuplicate(row.pointer));
        }
        this.#addMenuItem(menu, "Copy JSON", () => void this.#copyRow(row));
        if (row.pointer !== "") {
          this.#addMenuItem(menu, "Delete", () => this.#callbacks.onDelete(row.pointer), true);
        }
        const separator = document.createElement("div");
        separator.className = "row-menu-separator";
        menu.appendChild(separator);
      }
      const label = document.createElement("div");
      label.className = "row-menu-label";
      label.textContent = "Type";
      menu.appendChild(label);
      const typeRow = document.createElement("div");
      typeRow.className = "row-menu-types";
      for (const type of TYPE_CHOICES) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "row-menu-type";
        button.dataset.type = type;
        button.textContent = type;
        button.setAttribute("aria-pressed", String(row.type === type));
        button.classList.toggle("active", row.type === type);
        button.addEventListener("click", () => {
          this.#closeMenu();
          this.#callbacks.onChangeType(row.pointer, type);
          this.#focusAfterAction(row.pointer);
        });
        typeRow.appendChild(button);
      }
      menu.appendChild(typeRow);
      menu.style.position = "fixed";
      menu.style.visibility = "hidden";
      this.#shadowRoot.appendChild(menu);
      menu.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          this.#closeMenu();
          this.setSelection(row.pointer, { focus: true });
          return;
        }
        if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
        event.preventDefault();
        const buttons = Array.from(menu.querySelectorAll("button"));
        const active = this.#shadowRoot.activeElement;
        const index = buttons.indexOf(active);
        const direction = event.key === "ArrowDown" ? 1 : -1;
        const next = buttons[(index + direction + buttons.length) % buttons.length];
        next?.focus();
      });
      const rect = anchor.getBoundingClientRect();
      const viewportWidth = typeof window === "undefined" ? 1024 : window.innerWidth;
      const viewportHeight = typeof window === "undefined" ? 768 : window.innerHeight;
      const menuRect = menu.getBoundingClientRect();
      menu.style.left = `${Math.max(8, Math.min(rect.left, viewportWidth - menuRect.width - 8))}px`;
      menu.style.top = `${Math.max(8, Math.min(rect.bottom + 4, viewportHeight - menuRect.height - 8))}px`;
      menu.style.visibility = "";
      const onPointerDown = (event) => {
        if (!event.composedPath().includes(menu)) this.#closeMenu();
      };
      document.addEventListener("pointerdown", onPointerDown, true);
      this.#menuCleanup = () => document.removeEventListener("pointerdown", onPointerDown, true);
      this.#menu = menu;
      const firstButton = menu.querySelector("button");
      firstButton?.focus();
    }
    #addMenuItem(menu, label, action, danger = false) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `row-menu-item${danger ? " danger" : ""}`;
      button.setAttribute("role", "menuitem");
      button.textContent = label;
      button.addEventListener("click", () => {
        const pointer = menu.dataset.pointer ?? "";
        this.#closeMenu();
        action();
        this.#focusAfterAction(pointer);
      });
      menu.appendChild(button);
    }
    #focusAfterAction(preferred) {
      const pointer = this.#selected !== null && this.#rows.has(this.#selected) ? this.#selected : this.#rows.has(preferred) ? preferred : "";
      if (this.#rows.has(pointer)) {
        this.setSelection(pointer, { focus: true, emit: false });
        return;
      }
      this.#rows.get("")?.element.focus({ preventScroll: true });
    }
    #closeMenu() {
      this.#menuCleanup?.();
      this.#menuCleanup = null;
      this.#menu?.remove();
      this.#menu = null;
    }
    async #copyRow(row) {
      const indent = Math.max(0, Math.floor(this.#options.indent));
      let text = JSON.stringify(row.value, null, indent);
      if (text === void 0) text = "null";
      if (this.#options.copyWithKey && row.key !== null) {
        const keyText = row.keyIsIndex ? row.key : JSON.stringify(row.key);
        text = `${keyText}: ${text}`;
      }
      await this.#writeClipboard(text);
    }
    async #writeClipboard(text) {
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
          return;
        }
      } catch {
      }
      try {
        const area = document.createElement("textarea");
        area.value = text;
        area.style.position = "fixed";
        area.style.opacity = "0";
        this.#shadowRoot.appendChild(area);
        area.select();
        if (typeof document.execCommand === "function") {
          document.execCommand("copy");
        }
        area.remove();
      } catch {
      }
    }
    // -------------------------------------------------------------------------
    // Inline editing
    // -------------------------------------------------------------------------
    #createInput(kind, value, ariaLabel, multiline = false) {
      const input = multiline ? document.createElement("textarea") : document.createElement("input");
      if (input instanceof HTMLTextAreaElement) {
        input.rows = 1;
        input.wrap = "soft";
      } else {
        input.type = "text";
      }
      input.className = `editor-input ${kind}-input`;
      input.value = value;
      input.autocomplete = "off";
      input.spellcheck = false;
      input.setAttribute("aria-label", ariaLabel);
      this.#adjustInputSize(input);
      return input;
    }
    #adjustInputSize(input) {
      if (input.tagName === "TEXTAREA") {
        const textarea = input;
        const longestLine = textarea.value.split("\n").reduce((longest, line) => Math.max(longest, line.length), 0);
        textarea.style.width = `min(${Math.min(60, Math.max(8, longestLine + 1))}ch, 100%)`;
        textarea.style.height = "auto";
        const height = textarea.scrollHeight;
        if (height > 0) {
          const maximum = 220;
          textarea.style.height = `${Math.min(height, maximum)}px`;
          textarea.style.overflowY = height > maximum ? "auto" : "hidden";
        }
        return;
      }
      input.style.width = `min(${Math.max(4, input.value.length + 1)}ch, 100%)`;
    }
    #handleEditInput = () => {
      const state = this.#editing;
      if (!state) return;
      this.#adjustInputSize(state.input);
      state.input.classList.remove("invalid");
      state.input.removeAttribute("aria-invalid");
      if (state.error) {
        state.error.remove();
        state.error = null;
      }
      state.row.element.classList.remove("invalid");
      if (state.mode === "value") {
        const result = this.#parseValue(state.row, state.input.value);
        this.#callbacks.onInput(state.row.pointer, state.input.value, result.ok ? result.value : void 0, result.ok);
      }
    };
    #handleEditKeyDown = (event) => {
      const state = this.#editing;
      if (!state) return;
      const keyboardEvent = event;
      if (keyboardEvent.isComposing) return;
      if (keyboardEvent.key === "Enter") {
        if (state.input.tagName === "TEXTAREA" && keyboardEvent.shiftKey) return;
        keyboardEvent.preventDefault();
        keyboardEvent.stopPropagation();
        this.#commitEdit();
        return;
      }
      if (keyboardEvent.key === "Escape") {
        keyboardEvent.preventDefault();
        keyboardEvent.stopPropagation();
        const pointer = state.row.pointer;
        this.#cancelEdit();
        this.setSelection(pointer, { focus: true, emit: false });
        return;
      }
      if (keyboardEvent.key === "Tab") {
        keyboardEvent.preventDefault();
        keyboardEvent.stopPropagation();
        const pointer = state.row.pointer;
        const direction = keyboardEvent.shiftKey ? -1 : 1;
        this.#commitEdit();
        if (this.#editing) return;
        if (state.mode === "value") {
          this.#focusRelative(pointer, direction, true);
        }
      }
    };
    #handleEditBlur = () => {
      if (!this.#editing || this.#editing.settled) return;
      this.#commitEdit();
    };
    #commitEdit() {
      const state = this.#editing;
      if (!state || state.settled) return;
      const raw = state.input.value;
      if (state.mode === "value") {
        const result = this.#parseValue(state.row, raw);
        if (!result.ok) {
          this.#markInvalid(state, result.message);
          return;
        }
        state.settled = true;
        this.#cleanupEdit();
        if (!Object.is(result.value, state.row.value)) {
          this.#callbacks.onCommitValue(state.row.pointer, result.value);
        }
        this.setSelection(state.row.pointer, { focus: true, emit: false });
        return;
      }
      if (raw === "") {
        this.#markInvalid(state, "A key must not be empty");
        return;
      }
      if (raw !== state.row.key) {
        const parentValue = this.#root === void 0 ? null : getAt(this.#root, parentPointer(state.row.pointer));
        if (isJsonObject(parentValue) && Object.prototype.hasOwnProperty.call(parentValue, raw)) {
          this.#markInvalid(state, `Key "${raw}" already exists`);
          return;
        }
      }
      state.settled = true;
      this.#cleanupEdit();
      if (raw !== state.row.key) {
        this.#callbacks.onCommitKey(state.row.pointer, raw);
      }
      if (this.#selected !== null) {
        this.setSelection(this.#selected, { focus: true, emit: false });
      }
    }
    #parseValue(row, raw) {
      switch (row.type) {
        case "string":
          return { ok: true, value: raw };
        case "number": {
          const number = parseJsonNumber(raw);
          if (number === null) return { ok: false, message: "Enter a valid number" };
          return { ok: true, value: number };
        }
        default:
          return { ok: false, message: "This value cannot be edited as text" };
      }
    }
    #markInvalid(state, message) {
      state.input.classList.add("invalid");
      state.input.setAttribute("aria-invalid", "true");
      state.input.title = message;
      state.row.element.classList.add("invalid");
      if (!state.error) {
        const error = document.createElement("span");
        error.className = "edit-error";
        error.setAttribute("role", "alert");
        state.input.after(error);
        state.error = error;
      }
      state.error.textContent = message;
    }
    #cleanupEdit() {
      const state = this.#editing;
      if (!state) return;
      state.input.removeEventListener("keydown", this.#handleEditKeyDown);
      state.input.removeEventListener("blur", this.#handleEditBlur);
      state.input.removeEventListener("input", this.#handleEditInput);
      state.error?.remove();
      if (state.original.isConnected) {
        state.original.style.display = "";
      }
      state.row.element.classList.remove("editing", "invalid");
      state.input.remove();
      this.#editing = null;
    }
    #cancelEdit() {
      if (!this.#editing) return;
      this.#editing.settled = true;
      this.#cleanupEdit();
    }
    // -------------------------------------------------------------------------
    // Search
    // -------------------------------------------------------------------------
    #collectMatches(root, term) {
      const needle = term.toLowerCase();
      const matches = [];
      const visit = (value, pointer, key) => {
        if (key !== null && key.toLowerCase().includes(needle)) {
          matches.push({ pointer, side: "key" });
        }
        if (isContainer(value)) {
          if (Array.isArray(value)) {
            value.forEach((child, index) => {
              visit(child, childPointer(pointer, String(index)), String(index));
            });
          } else {
            for (const [childKey, child] of Object.entries(value)) {
              visit(child, childPointer(pointer, childKey), childKey);
            }
          }
          return;
        }
        const text = typeof value === "string" ? value : String(value);
        if (text.toLowerCase().includes(needle)) {
          matches.push({ pointer, side: "value" });
        }
      };
      visit(root, "", null);
      return matches;
    }
    #highlightMatch(match) {
      const row = this.#rows.get(match.pointer);
      if (!row) return;
      const element = match.side === "key" ? row.keyElement : row.valueElement;
      element?.classList.add("match");
    }
    #clearHighlights() {
      for (const row of this.#rows.values()) {
        row.keyElement?.classList.remove("match", "current-match");
        row.valueElement?.classList.remove("match", "current-match");
      }
    }
    #updateCurrentMatch(scroll) {
      for (const row2 of this.#rows.values()) {
        row2.keyElement?.classList.remove("current-match");
        row2.valueElement?.classList.remove("current-match");
      }
      const match = this.#searchMatches[this.#currentMatch];
      if (!match) return;
      const row = this.#rows.get(match.pointer);
      if (!row) return;
      const element = match.side === "key" ? row.keyElement : row.valueElement;
      if (!element) return;
      element.classList.add("current-match");
      if (scroll && typeof element.scrollIntoView === "function") {
        element.scrollIntoView({ block: "center", behavior: "smooth" });
      }
    }
    #pointExists(pointer) {
      if (this.#root === void 0) return false;
      try {
        getAt(this.#root, pointer);
        return true;
      } catch {
        return false;
      }
    }
  };

  // src/themes.ts
  var themes = {
    apathy: [
      "#031a16",
      "#0b342d",
      "#184e45",
      "#2b685e",
      "#5f9c92",
      "#81b5ac",
      "#a7cec8",
      "#d2e7e4",
      "#3e9688",
      "#3e7996",
      "#3e4c96",
      "#883e96",
      "#963e4c",
      "#96883e",
      "#4c963e",
      "#3e965b"
    ],
    ashes: [
      "#1c2023",
      "#393f45",
      "#565e65",
      "#747c84",
      "#adb3ba",
      "#c7ccd1",
      "#dfe2e5",
      "#f3f4f5",
      "#c7ae95",
      "#c7c795",
      "#aec795",
      "#95c7ae",
      "#95aec7",
      "#ae95c7",
      "#c795ae",
      "#c79595"
    ],
    "atelier-dune-light": [
      "#fefbec",
      "#e8e4cf",
      "#a6a28c",
      "#999580",
      "#7d7a68",
      "#6e6b5e",
      "#292824",
      "#20201d",
      "#d73737",
      "#b65611",
      "#ae9513",
      "#60ac39",
      "#1fad83",
      "#6684e1",
      "#b854d4",
      "#d43552"
    ],
    "atelier-dune": [
      "#20201d",
      "#292824",
      "#6e6b5e",
      "#7d7a68",
      "#999580",
      "#a6a28c",
      "#e8e4cf",
      "#fefbec",
      "#d73737",
      "#b65611",
      "#ae9513",
      "#60ac39",
      "#1fad83",
      "#6684e1",
      "#b854d4",
      "#d43552"
    ],
    atlas: [
      "#002635",
      "#00384d",
      "#517f8d",
      "#6c8b91",
      "#869696",
      "#a1a19a",
      "#e6e6dc",
      "#fafaf8",
      "#ff5a67",
      "#f08e48",
      "#ffcc1b",
      "#7fc06e",
      "#14747e",
      "#5dd7b9",
      "#9a70a4",
      "#c43060"
    ],
    bespin: [
      "#28211c",
      "#36312e",
      "#5e5d5c",
      "#666666",
      "#797977",
      "#8a8986",
      "#9d9b97",
      "#baae9e",
      "#cf6a4c",
      "#cf7d34",
      "#f9ee98",
      "#54be0d",
      "#afc4db",
      "#5ea6ea",
      "#9b859d",
      "#937121"
    ],
    "black-metal": [
      "#000000",
      "#121212",
      "#222222",
      "#333333",
      "#999999",
      "#c1c1c1",
      "#999999",
      "#c1c1c1",
      "#5f8787",
      "#aaaaaa",
      "#a06666",
      "#dd9999",
      "#aaaaaa",
      "#888888",
      "#999999",
      "#444444"
    ],
    brewer: [
      "#0c0d0e",
      "#2e2f30",
      "#515253",
      "#737475",
      "#959697",
      "#b7b8b9",
      "#dadbdc",
      "#fcfdfe",
      "#e31a1c",
      "#e6550d",
      "#dca060",
      "#31a354",
      "#80b1d3",
      "#3182bd",
      "#756bb1",
      "#b15928"
    ],
    bright: [
      "#000000",
      "#303030",
      "#505050",
      "#b0b0b0",
      "#d0d0d0",
      "#e0e0e0",
      "#f5f5f5",
      "#ffffff",
      "#fb0120",
      "#fc6d24",
      "#fda331",
      "#a1c659",
      "#76c7b7",
      "#6fb3d2",
      "#d381c3",
      "#be643c"
    ],
    brogrammer: [
      "#1f1f1f",
      "#f81118",
      "#2dc55e",
      "#ecba0f",
      "#2a84d2",
      "#4e5ab7",
      "#1081d6",
      "#d6dbe5",
      "#d6dbe5",
      "#de352e",
      "#1dd361",
      "#f3bd09",
      "#1081d6",
      "#5350b9",
      "#0f7ddb",
      "#ffffff"
    ],
    "brushtrees-dark": [
      "#485867",
      "#5a6d7a",
      "#6d828e",
      "#8299a1",
      "#98afb5",
      "#b0c5c8",
      "#c9dbdc",
      "#e3efef",
      "#b38686",
      "#d8bba2",
      "#aab386",
      "#87b386",
      "#86b3b3",
      "#868cb3",
      "#b386b2",
      "#b39f9f"
    ],
    brushtrees: [
      "#e3efef",
      "#c9dbdc",
      "#b0c5c8",
      "#98afb5",
      "#8299a1",
      "#6d828e",
      "#5a6d7a",
      "#485867",
      "#b38686",
      "#d8bba2",
      "#aab386",
      "#87b386",
      "#86b3b3",
      "#868cb3",
      "#b386b2",
      "#b39f9f"
    ],
    chalk: [
      "#151515",
      "#202020",
      "#303030",
      "#505050",
      "#b0b0b0",
      "#d0d0d0",
      "#e0e0e0",
      "#f5f5f5",
      "#fb9fb1",
      "#eda987",
      "#ddb26f",
      "#acc267",
      "#12cfc0",
      "#6fc2ef",
      "#e1a3ee",
      "#deaf8f"
    ],
    circus: [
      "#191919",
      "#202020",
      "#303030",
      "#5f5a60",
      "#505050",
      "#a7a7a7",
      "#808080",
      "#ffffff",
      "#dc657d",
      "#4bb1a7",
      "#c3ba63",
      "#84b97c",
      "#4bb1a7",
      "#639ee4",
      "#b888e2",
      "#b888e2"
    ],
    "classic-dark": [
      "#151515",
      "#202020",
      "#303030",
      "#505050",
      "#b0b0b0",
      "#d0d0d0",
      "#e0e0e0",
      "#f5f5f5",
      "#ac4142",
      "#d28445",
      "#f4bf75",
      "#90a959",
      "#75b5aa",
      "#6a9fb5",
      "#aa759f",
      "#8f5536"
    ],
    "classic-light": [
      "#f5f5f5",
      "#e0e0e0",
      "#d0d0d0",
      "#b0b0b0",
      "#505050",
      "#303030",
      "#202020",
      "#151515",
      "#ac4142",
      "#d28445",
      "#f4bf75",
      "#90a959",
      "#75b5aa",
      "#6a9fb5",
      "#aa759f",
      "#8f5536"
    ],
    codeschool: [
      "#232c31",
      "#1c3657",
      "#2a343a",
      "#3f4944",
      "#84898c",
      "#9ea7a6",
      "#a7cfa3",
      "#b5d8f6",
      "#2a5491",
      "#43820d",
      "#a03b1e",
      "#237986",
      "#b02f30",
      "#484d79",
      "#c59820",
      "#c98344"
    ],
    cupcake: [
      "#fbf1f2",
      "#f2f1f4",
      "#d8d5dd",
      "#bfb9c6",
      "#a59daf",
      "#8b8198",
      "#72677e",
      "#585062",
      "#d57e85",
      "#ebb790",
      "#dcb16c",
      "#a3b367",
      "#69a9a7",
      "#7297b9",
      "#bb99b4",
      "#baa58c"
    ],
    cupertino: [
      "#ffffff",
      "#c0c0c0",
      "#c0c0c0",
      "#808080",
      "#808080",
      "#404040",
      "#404040",
      "#5e5e5e",
      "#c41a15",
      "#eb8500",
      "#826b28",
      "#007400",
      "#318495",
      "#0000ff",
      "#a90d91",
      "#826b28"
    ],
    darcula: [
      "#2b2b2b",
      "#323232",
      "#323232",
      "#606366",
      "#a4a3a3",
      "#a9b7c6",
      "#ffc66d",
      "#ffffff",
      "#4eade5",
      "#689757",
      "#bbb529",
      "#6a8759",
      "#629755",
      "#9876aa",
      "#cc7832",
      "#808080"
    ],
    darktooth: [
      "#1d2021",
      "#32302f",
      "#504945",
      "#665c54",
      "#928374",
      "#a89984",
      "#d5c4a1",
      "#fdf4c1",
      "#fb543f",
      "#fe8625",
      "#fac03b",
      "#95c085",
      "#8ba59b",
      "#0d6678",
      "#8f4673",
      "#a87322"
    ],
    "default-dark": [
      "#181818",
      "#282828",
      "#383838",
      "#585858",
      "#b8b8b8",
      "#d8d8d8",
      "#e8e8e8",
      "#f8f8f8",
      "#ab4642",
      "#dc9656",
      "#f7ca88",
      "#a1b56c",
      "#86c1b9",
      "#7cafc2",
      "#ba8baf",
      "#a16946"
    ],
    "default-light": [
      "#ffffff",
      "#e8e8e8",
      "#d8d8d8",
      "#b8b8b8",
      "#585858",
      "#383838",
      "#282828",
      "#181818",
      "#ab4642",
      "#dc9656",
      "#ab4642",
      "#a1b56c",
      "#86c1b9",
      "#7cafc2",
      "#ba8baf",
      "#a16946"
    ],
    dracula: [
      "#282936",
      "#3a3c4e",
      "#4d4f68",
      "#626483",
      "#62d6e8",
      "#e9e9f4",
      "#f1f2f8",
      "#f7f7fb",
      "#ea51b2",
      "#b45bcf",
      "#00f769",
      "#ebff87",
      "#a1efe4",
      "#62d6e8",
      "#b45bcf",
      "#00f769"
    ],
    eighties: [
      "#2d2d2d",
      "#393939",
      "#515151",
      "#747369",
      "#a09f93",
      "#d3d0c8",
      "#e8e6df",
      "#f2f0ec",
      "#f2777a",
      "#f99157",
      "#ffcc66",
      "#99cc99",
      "#66cccc",
      "#6699cc",
      "#cc99cc",
      "#d27b53"
    ],
    embers: [
      "#16130f",
      "#2c2620",
      "#433b32",
      "#5a5047",
      "#8a8075",
      "#a39a90",
      "#beb6ae",
      "#dbd6d1",
      "#826d57",
      "#828257",
      "#6d8257",
      "#57826d",
      "#576d82",
      "#6d5782",
      "#82576d",
      "#825757"
    ],
    flat: [
      "#2c3e50",
      "#34495e",
      "#7f8c8d",
      "#95a5a6",
      "#bdc3c7",
      "#e0e0e0",
      "#f5f5f5",
      "#ecf0f1",
      "#e74c3c",
      "#e67e22",
      "#f1c40f",
      "#2ecc71",
      "#1abc9c",
      "#3498db",
      "#9b59b6",
      "#be643c"
    ],
    "fruit-soda": [
      "#f1ecf1",
      "#e0dee0",
      "#d8d5d5",
      "#b5b4b6",
      "#979598",
      "#515151",
      "#474545",
      "#2d2c2c",
      "#fe3e31",
      "#fe6d08",
      "#f7e203",
      "#47f74c",
      "#0f9cfd",
      "#2931df",
      "#611fce",
      "#b16f40"
    ],
    github: [
      "#ffffff",
      "#f5f5f5",
      "#c8c8fa",
      "#969896",
      "#e8e8e8",
      "#333333",
      "#ffffff",
      "#969896",
      "#ed6a43",
      "#0086b3",
      "#795da3",
      "#183691",
      "#183691",
      "#795da3",
      "#a71d5d",
      "#333333"
    ],
    "google-dark": [
      "#1d1f21",
      "#282a2e",
      "#373b41",
      "#969896",
      "#b4b7b4",
      "#c5c8c6",
      "#e0e0e0",
      "#ffffff",
      "#cc342b",
      "#f96a38",
      "#fba922",
      "#198844",
      "#3971ed",
      "#3971ed",
      "#a36ac7",
      "#3971ed"
    ],
    "google-light": [
      "#ffffff",
      "#e0e0e0",
      "#c5c8c6",
      "#b4b7b4",
      "#969896",
      "#373b41",
      "#282a2e",
      "#1d1f21",
      "#cc342b",
      "#f96a38",
      "#fba922",
      "#198844",
      "#3971ed",
      "#3971ed",
      "#a36ac7",
      "#3971ed"
    ],
    "grayscale-dark": [
      "#101010",
      "#252525",
      "#464646",
      "#525252",
      "#ababab",
      "#b9b9b9",
      "#e3e3e3",
      "#f7f7f7",
      "#7c7c7c",
      "#999999",
      "#a0a0a0",
      "#8e8e8e",
      "#868686",
      "#686868",
      "#747474",
      "#5e5e5e"
    ],
    "grayscale-light": [
      "#f7f7f7",
      "#e3e3e3",
      "#b9b9b9",
      "#ababab",
      "#525252",
      "#464646",
      "#252525",
      "#101010",
      "#7c7c7c",
      "#999999",
      "#a0a0a0",
      "#8e8e8e",
      "#868686",
      "#686868",
      "#747474",
      "#5e5e5e"
    ],
    greenscreen: [
      "#001100",
      "#003300",
      "#005500",
      "#007700",
      "#009900",
      "#00bb00",
      "#00dd00",
      "#00ff00",
      "#007700",
      "#009900",
      "#007700",
      "#00bb00",
      "#005500",
      "#009900",
      "#00bb00",
      "#005500"
    ],
    "gruvbox-dark-hard": [
      "#1d2021",
      "#3c3836",
      "#504945",
      "#665c54",
      "#bdae93",
      "#d5c4a1",
      "#ebdbb2",
      "#fbf1c7",
      "#fb4934",
      "#fe8019",
      "#fabd2f",
      "#b8bb26",
      "#8ec07c",
      "#83a598",
      "#d3869b",
      "#d65d0e"
    ],
    "gruvbox-light-hard": [
      "#f9f5d7",
      "#ebdbb2",
      "#d5c4a1",
      "#bdae93",
      "#665c54",
      "#504945",
      "#3c3836",
      "#282828",
      "#9d0006",
      "#af3a03",
      "#b57614",
      "#79740e",
      "#427b58",
      "#076678",
      "#8f3f71",
      "#d65d0e"
    ],
    "harmonic-dark": [
      "#0b1c2c",
      "#223b54",
      "#405c79",
      "#627e99",
      "#aabcce",
      "#cbd6e2",
      "#e5ebf1",
      "#f7f9fb",
      "#bf8b56",
      "#bfbf56",
      "#8bbf56",
      "#56bf8b",
      "#568bbf",
      "#8b56bf",
      "#bf568b",
      "#bf5656"
    ],
    "harmonic-light": [
      "#f7f9fb",
      "#e5ebf1",
      "#cbd6e2",
      "#aabcce",
      "#627e99",
      "#405c79",
      "#223b54",
      "#0b1c2c",
      "#bf8b56",
      "#bfbf56",
      "#8bbf56",
      "#56bf8b",
      "#568bbf",
      "#8b56bf",
      "#bf568b",
      "#bf5656"
    ],
    "heetch-light": [
      "#feffff",
      "#392551",
      "#7b6d8b",
      "#9c92a8",
      "#ddd6e5",
      "#5a496e",
      "#470546",
      "#190134",
      "#27d9d5",
      "#bdb6c5",
      "#5ba2b6",
      "#f80059",
      "#c33678",
      "#47f9f5",
      "#bd0152",
      "#dedae2"
    ],
    heetch: [
      "#190134",
      "#392551",
      "#5a496e",
      "#7b6d8b",
      "#9c92a8",
      "#bdb6c5",
      "#dedae2",
      "#feffff",
      "#27d9d5",
      "#5ba2b6",
      "#8f6c97",
      "#c33678",
      "#f80059",
      "#bd0152",
      "#82034c",
      "#470546"
    ],
    helios: [
      "#1d2021",
      "#383c3e",
      "#53585b",
      "#6f7579",
      "#cdcdcd",
      "#d5d5d5",
      "#dddddd",
      "#e5e5e5",
      "#d72638",
      "#eb8413",
      "#f19d1a",
      "#88b92d",
      "#1ba595",
      "#1e8bac",
      "#be4264",
      "#c85e0d"
    ],
    hopscotch: [
      "#322931",
      "#433b42",
      "#5c545b",
      "#797379",
      "#989498",
      "#b9b5b8",
      "#d5d3d5",
      "#ffffff",
      "#dd464c",
      "#fd8b19",
      "#fdcc59",
      "#8fc13e",
      "#149b93",
      "#1290bf",
      "#c85e7c",
      "#b33508"
    ],
    "horizon-dark": [
      "#1c1e26",
      "#232530",
      "#2e303e",
      "#676a8d",
      "#ced1d0",
      "#cbced0",
      "#dcdfe4",
      "#e3e6ee",
      "#e93c58",
      "#e58d7d",
      "#efb993",
      "#efaf8e",
      "#24a8b4",
      "#df5273",
      "#b072d1",
      "#e4a382"
    ],
    "ia-dark": [
      "#1a1a1a",
      "#222222",
      "#1d414d",
      "#767676",
      "#b8b8b8",
      "#cccccc",
      "#e8e8e8",
      "#f8f8f8",
      "#d88568",
      "#d86868",
      "#b99353",
      "#83a471",
      "#7c9cae",
      "#8eccdd",
      "#b98eb2",
      "#8b6c37"
    ],
    "ia-light": [
      "#f6f6f6",
      "#dedede",
      "#bde5f2",
      "#898989",
      "#767676",
      "#181818",
      "#e8e8e8",
      "#898989",
      "#9c5a02",
      "#c43e18",
      "#c48218",
      "#38781c",
      "#2d6bb1",
      "#48bac2",
      "#a94598",
      "#8b6c37"
    ],
    icy: [
      "#021012",
      "#031619",
      "#041f23",
      "#052e34",
      "#064048",
      "#095b67",
      "#0c7c8c",
      "#109cb0",
      "#16c1d9",
      "#b3ebf2",
      "#80deea",
      "#4dd0e1",
      "#26c6da",
      "#00bcd4",
      "#00acc1",
      "#0097a7"
    ],
    isotope: [
      "#000000",
      "#404040",
      "#606060",
      "#808080",
      "#c0c0c0",
      "#d0d0d0",
      "#e0e0e0",
      "#ffffff",
      "#ff0000",
      "#ff9900",
      "#ff0099",
      "#33ff00",
      "#00ffff",
      "#0066ff",
      "#cc00ff",
      "#3300ff"
    ],
    macintosh: [
      "#000000",
      "#404040",
      "#404040",
      "#808080",
      "#808080",
      "#c0c0c0",
      "#c0c0c0",
      "#ffffff",
      "#dd0907",
      "#ff6403",
      "#fbf305",
      "#1fb714",
      "#02abea",
      "#0000d3",
      "#4700a5",
      "#90713a"
    ],
    marrakesh: [
      "#201602",
      "#302e00",
      "#5f5b17",
      "#6c6823",
      "#86813b",
      "#948e48",
      "#ccc37a",
      "#faf0a5",
      "#c35359",
      "#b36144",
      "#a88339",
      "#18974e",
      "#75a738",
      "#477ca1",
      "#8868b3",
      "#b3588e"
    ],
    materia: [
      "#263238",
      "#2c393f",
      "#37474f",
      "#707880",
      "#c9ccd3",
      "#cdd3de",
      "#d5dbe5",
      "#ffffff",
      "#ec5f67",
      "#ea9560",
      "#ffcc00",
      "#8bd649",
      "#80cbc4",
      "#89ddff",
      "#82aaff",
      "#ec5f67"
    ],
    "material-lighter": [
      "#fafafa",
      "#e7eaec",
      "#cceae7",
      "#ccd7da",
      "#8796b0",
      "#80cbc4",
      "#80cbc4",
      "#666666",
      "#ff5370",
      "#f76d47",
      "#ffb62c",
      "#91b859",
      "#39adb5",
      "#6182b8",
      "#7c4dff",
      "#e53935"
    ],
    material: [
      "#263238",
      "#2e3c43",
      "#314549",
      "#546e7a",
      "#b2ccd6",
      "#eeffff",
      "#eeffff",
      "#ffffff",
      "#f07178",
      "#f78c6c",
      "#ffcb6b",
      "#c3e88d",
      "#89ddff",
      "#82aaff",
      "#c792ea",
      "#ff5370"
    ],
    "mellow-purple": [
      "#1e0528",
      "#1a092d",
      "#331354",
      "#320f55",
      "#873582",
      "#ffeeff",
      "#ffeeff",
      "#f8c0ff",
      "#00d9e9",
      "#aa00a3",
      "#955ae7",
      "#05cb0d",
      "#b900b1",
      "#550068",
      "#8991bb",
      "#4d6fff"
    ],
    "mexico-light": [
      "#f8f8f8",
      "#e8e8e8",
      "#d8d8d8",
      "#b8b8b8",
      "#585858",
      "#383838",
      "#282828",
      "#181818",
      "#ab4642",
      "#dc9656",
      "#f79a0e",
      "#538947",
      "#4b8093",
      "#7cafc2",
      "#96609e",
      "#a16946"
    ],
    mocha: [
      "#3b3228",
      "#534636",
      "#645240",
      "#7e705a",
      "#b8afad",
      "#d0c8c6",
      "#e9e1dd",
      "#f5eeeb",
      "#cb6077",
      "#d28b71",
      "#f4bc87",
      "#beb55b",
      "#7bbda4",
      "#8ab3b5",
      "#a89bb9",
      "#bb9584"
    ],
    monokai: [
      "#272822",
      "#383830",
      "#49483e",
      "#75715e",
      "#a59f85",
      "#f8f8f2",
      "#f5f4f1",
      "#f9f8f5",
      "#f92672",
      "#fd971f",
      "#f4bf75",
      "#a6e22e",
      "#a1efe4",
      "#66d9ef",
      "#ae81ff",
      "#cc6633"
    ],
    nord: [
      "#2e3440",
      "#3b4252",
      "#434c5e",
      "#4c566a",
      "#d8dee9",
      "#e5e9f0",
      "#eceff4",
      "#8fbcbb",
      "#88c0d0",
      "#81a1c1",
      "#5e81ac",
      "#bf616a",
      "#d08770",
      "#ebcb8b",
      "#a3be8c",
      "#b48ead"
    ],
    ocean: [
      "#2b303b",
      "#343d46",
      "#4f5b66",
      "#65737e",
      "#a7adba",
      "#c0c5ce",
      "#dfe1e8",
      "#eff1f5",
      "#bf616a",
      "#d08770",
      "#ebcb8b",
      "#a3be8c",
      "#96b5b4",
      "#8fa1b3",
      "#b48ead",
      "#ab7967"
    ],
    "one-light": [
      "#fafafa",
      "#f0f0f1",
      "#e5e5e6",
      "#a0a1a7",
      "#696c77",
      "#383a42",
      "#202227",
      "#090a0b",
      "#ca1243",
      "#d75f00",
      "#c18401",
      "#50a14f",
      "#0184bc",
      "#4078f2",
      "#a626a4",
      "#986801"
    ],
    onedark: [
      "#282c34",
      "#353b45",
      "#3e4451",
      "#545862",
      "#565c64",
      "#abb2bf",
      "#b6bdca",
      "#c8ccd4",
      "#e06c75",
      "#d19a66",
      "#e5c07b",
      "#98c379",
      "#56b6c2",
      "#61afef",
      "#c678dd",
      "#be5046"
    ],
    "papercolor-dark": [
      "#1c1c1c",
      "#af005f",
      "#5faf00",
      "#d7af5f",
      "#5fafd7",
      "#808080",
      "#d7875f",
      "#d0d0d0",
      "#585858",
      "#5faf5f",
      "#afd700",
      "#af87d7",
      "#ffaf00",
      "#ff5faf",
      "#00afaf",
      "#5f8787"
    ],
    "papercolor-light": [
      "#eeeeee",
      "#af0000",
      "#008700",
      "#5f8700",
      "#0087af",
      "#878787",
      "#005f87",
      "#444444",
      "#bcbcbc",
      "#d70000",
      "#d70087",
      "#8700af",
      "#d75f00",
      "#d75f00",
      "#005faf",
      "#005f87"
    ],
    paraiso: [
      "#2f1e2e",
      "#41323f",
      "#4f424c",
      "#776e71",
      "#8d8687",
      "#a39e9b",
      "#b9b6b0",
      "#e7e9db",
      "#ef6155",
      "#f99b15",
      "#fec418",
      "#48b685",
      "#5bc4bf",
      "#06b6ef",
      "#815ba4",
      "#e96ba8"
    ],
    pico: [
      "#000000",
      "#1d2b53",
      "#7e2553",
      "#008751",
      "#ab5236",
      "#5f574f",
      "#c2c3c7",
      "#fff1e8",
      "#ff004d",
      "#ffa300",
      "#fff024",
      "#00e756",
      "#29adff",
      "#83769c",
      "#ff77a8",
      "#ffccaa"
    ],
    pop: [
      "#000000",
      "#202020",
      "#303030",
      "#505050",
      "#b0b0b0",
      "#d0d0d0",
      "#e0e0e0",
      "#ffffff",
      "#eb008a",
      "#f29333",
      "#f8ca12",
      "#37b349",
      "#00aabb",
      "#0e5a94",
      "#b31e8d",
      "#7a2d00"
    ],
    railscasts: [
      "#2b2b2b",
      "#272935",
      "#3a4055",
      "#5a647e",
      "#d4cfc9",
      "#e6e1dc",
      "#f4f1ed",
      "#f9f7f3",
      "#da4939",
      "#cc7833",
      "#ffc66d",
      "#a5c261",
      "#519f50",
      "#6d9cbe",
      "#b6b3eb",
      "#bc9458"
    ],
    seti: [
      "#151718",
      "#282a2b",
      "#3b758c",
      "#41535b",
      "#43a5d5",
      "#d6d6d6",
      "#eeeeee",
      "#ffffff",
      "#cd3f45",
      "#db7b55",
      "#e6cd69",
      "#9fca56",
      "#55dbbe",
      "#55b5db",
      "#a074c4",
      "#8a553f"
    ],
    "solarized-dark": [
      "#002b36",
      "#073642",
      "#586e75",
      "#657b83",
      "#839496",
      "#93a1a1",
      "#eee8d5",
      "#fdf6e3",
      "#dc322f",
      "#cb4b16",
      "#b58900",
      "#859900",
      "#2aa198",
      "#268bd2",
      "#6c71c4",
      "#d33682"
    ],
    "solarized-light": [
      "#fdf6e3",
      "#eee8d5",
      "#93a1a1",
      "#839496",
      "#657b83",
      "#586e75",
      "#073642",
      "#002b36",
      "#dc322f",
      "#cb4b16",
      "#b58900",
      "#859900",
      "#2aa198",
      "#268bd2",
      "#6c71c4",
      "#d33682"
    ],
    spacemacs: [
      "#1f2022",
      "#282828",
      "#444155",
      "#585858",
      "#b8b8b8",
      "#a3a3a3",
      "#e8e8e8",
      "#f8f8f8",
      "#f2241f",
      "#ffa500",
      "#b1951d",
      "#67b11d",
      "#2d9574",
      "#4f97d7",
      "#a31db1",
      "#b03060"
    ],
    "summerfruit-dark": [
      "#151515",
      "#202020",
      "#303030",
      "#505050",
      "#b0b0b0",
      "#d0d0d0",
      "#e0e0e0",
      "#ffffff",
      "#ff0086",
      "#fd8900",
      "#aba800",
      "#00c918",
      "#1faaaa",
      "#3777e6",
      "#ad00a1",
      "#cc6633"
    ],
    "summerfruit-light": [
      "#ffffff",
      "#e0e0e0",
      "#d0d0d0",
      "#b0b0b0",
      "#000000",
      "#101010",
      "#151515",
      "#202020",
      "#ff0086",
      "#fd8900",
      "#aba800",
      "#00c918",
      "#1faaaa",
      "#3777e6",
      "#ad00a1",
      "#cc6633"
    ],
    "tomorrow-night": [
      "#1d1f21",
      "#282a2e",
      "#373b41",
      "#969896",
      "#b4b7b4",
      "#c5c8c6",
      "#e0e0e0",
      "#ffffff",
      "#cc6666",
      "#de935f",
      "#f0c674",
      "#b5bd68",
      "#8abeb7",
      "#81a2be",
      "#b294bb",
      "#a3685a"
    ],
    tomorrow: [
      "#ffffff",
      "#e0e0e0",
      "#d6d6d6",
      "#8e908c",
      "#969896",
      "#4d4d4c",
      "#282a2e",
      "#1d1f21",
      "#c82829",
      "#f5871f",
      "#eab700",
      "#718c00",
      "#3e999f",
      "#4271ae",
      "#8959a8",
      "#a3685a"
    ],
    tube: [
      "#231f20",
      "#1c3f95",
      "#5a5758",
      "#737171",
      "#959ca1",
      "#d9d8d8",
      "#e7e7e8",
      "#ffffff",
      "#ee2e24",
      "#f386a1",
      "#ffd204",
      "#00853e",
      "#85cebc",
      "#009ddc",
      "#98005d",
      "#b06110"
    ],
    twilight: [
      "#1e1e1e",
      "#323537",
      "#464b50",
      "#5f5a60",
      "#838184",
      "#a7a7a7",
      "#c3c3c3",
      "#ffffff",
      "#cf6a4c",
      "#cda869",
      "#f9ee98",
      "#8f9d6a",
      "#afc4db",
      "#7587a6",
      "#9b859d",
      "#9b703f"
    ],
    woodland: [
      "#231e18",
      "#302b25",
      "#48413a",
      "#9d8b70",
      "#b4a490",
      "#cabcb1",
      "#d7c8bc",
      "#e4d4c8",
      "#d35c5c",
      "#ca7f32",
      "#e0ac16",
      "#b7ba53",
      "#6eb958",
      "#88a4d3",
      "#bb90e2",
      "#b49368"
    ],
    zenburn: [
      "#383838",
      "#404040",
      "#606060",
      "#6f6f6f",
      "#808080",
      "#dcdccc",
      "#c0c0c0",
      "#ffffff",
      "#dca3a3",
      "#dfaf8f",
      "#e0cf9f",
      "#5f7f5f",
      "#93e0e3",
      "#7cb8bb",
      "#dc8cc3",
      "#000000"
    ]
  };
  var availableThemes = Object.keys(themes);
  var CSS_VARIABLE_PATTERN = /^var\(\s*--[\w-]+\s*\)$/;
  var isSafeThemeValue = (value) => {
    if (typeof value !== "string" || value.trim() === "") return false;
    if (/[;{}<>]/.test(value)) return false;
    if (CSS_VARIABLE_PATTERN.test(value)) return true;
    if (typeof CSS !== "undefined" && typeof CSS.supports === "function") {
      return CSS.supports("color", value);
    }
    return true;
  };
  var resolveTheme = (nameOrObject) => {
    if (typeof nameOrObject === "string") {
      if (!Object.prototype.hasOwnProperty.call(themes, nameOrObject)) {
        throw new Error(`${nameOrObject} not found`);
      }
      return themes[nameOrObject].reduce((map, value, index) => {
        map[`base0${index.toString(16).toUpperCase()}`] = value;
        return map;
      }, {});
    }
    return nameOrObject;
  };
  var HEX_COLOR = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;
  var parseHexColor = (value) => {
    const match = HEX_COLOR.exec(value.trim());
    if (!match) return null;
    let body = match[1];
    if (body.length === 3) {
      body = body.split("").map((character) => character + character).join("");
    }
    return [
      Number.parseInt(body.slice(0, 2), 16) / 255,
      Number.parseInt(body.slice(2, 4), 16) / 255,
      Number.parseInt(body.slice(4, 6), 16) / 255
    ];
  };
  var relativeLuminance = ([red, green, blue]) => {
    const linear = (channel) => channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    return 0.2126 * linear(red) + 0.7152 * linear(green) + 0.0722 * linear(blue);
  };
  var contrastRatio = (first, second) => {
    const firstLuminance = relativeLuminance(first);
    const secondLuminance = relativeLuminance(second);
    return (Math.max(firstLuminance, secondLuminance) + 0.05) / (Math.min(firstLuminance, secondLuminance) + 0.05);
  };
  var themeForegroundColor = (nameOrObject) => {
    let theme;
    try {
      theme = resolveTheme(nameOrObject);
    } catch {
      return "var(--base07)";
    }
    const background = theme.base00 ? parseHexColor(theme.base00) : null;
    if (!background) return "var(--base07)";
    let best = "var(--base07)";
    let bestContrast = -1;
    for (const key of ["base07", "base06", "base05"]) {
      const value = theme[key];
      if (typeof value !== "string") continue;
      const color = parseHexColor(value);
      if (!color) continue;
      const contrast = contrastRatio(color, background);
      if (contrast > bestContrast) {
        bestContrast = contrast;
        best = value;
      }
    }
    return best;
  };
  var themeStyles = (nameOrObject) => {
    const theme = resolveTheme(nameOrObject);
    const entries = Object.entries(theme);
    const normalizedEntries = entries.map(([key, value]) => {
      const match = /^base0([0-9a-f])$/i.exec(key);
      if (!match) {
        throw new Error(`Invalid theme value for ${key}`);
      }
      if (!isSafeThemeValue(value)) {
        throw new Error(`Invalid theme value for ${key}`);
      }
      return [`base0${match[1].toUpperCase()}`, value];
    });
    return `:host{${normalizedEntries.map(([key, value]) => `--${key}: ${value};`).join("")}}`;
  };

  // src/validator.ts
  function validateBoolean(value) {
    if (typeof value === "boolean") return value;
    if (value === "true") return true;
    if (value === "false") return false;
    throw new Error("should be a boolean");
  }
  function validateString(value) {
    if (typeof value === "string") return value;
    throw new Error("should be a string");
  }
  function validatePositiveNumber(value) {
    if (typeof value === "number" && value >= 0 && Number.isFinite(value)) return value;
    if (typeof value === "string" && value.trim() !== "") {
      const parsed = Number(value);
      if (Number.isFinite(parsed) && parsed >= 0) return parsed;
    }
    throw new Error("should be a positive number");
  }
  function validateBooleanOrPositiveNumber(value) {
    if (typeof value === "boolean") return value;
    if (typeof value === "number" && value >= 0 && Number.isFinite(value)) return value;
    if (value === "true") return true;
    if (value === "false") return false;
    if (typeof value === "string" && value.trim() !== "") {
      const parsed = Number(value);
      if (Number.isFinite(parsed) && parsed >= 0) return parsed;
    }
    throw new Error("should be a boolean or a positive number");
  }

  // src/component.ts
  var DEFAULT_OPTIONS = {
    indent: 2,
    expanded: 1,
    theme: "default-light",
    showDataTypes: true,
    showToolbar: false,
    expandIconType: "arrow",
    showCopy: true,
    showSize: true,
    showLink: true,
    showLineBreaks: false,
    showIndentGuides: true,
    preserveExpanded: false,
    expandEmpty: true,
    copyWithKey: false,
    readonly: false,
    enableUndo: true,
    maxUndoSteps: 200,
    arrayChunkSize: 100
  };
  var BASE_STYLES = typeof styles_default === "string" ? styles_default : "";
  var supportsConstructableStylesheets = typeof CSSStyleSheet !== "undefined" && typeof CSSStyleSheet.prototype.replaceSync === "function" && typeof ShadowRoot !== "undefined" && "adoptedStyleSheets" in ShadowRoot.prototype;
  var baseStyleSheet = supportsConstructableStylesheets ? new CSSStyleSheet() : null;
  if (baseStyleSheet) baseStyleSheet.replaceSync(BASE_STYLES);
  var HTMLElementBase = typeof HTMLElement === "undefined" ? class {
  } : HTMLElement;
  var OBSERVED_ATTRIBUTES = [
    "indent",
    "expanded",
    "theme",
    "show-data-types",
    "show-toolbar",
    "expand-icon-type",
    "show-copy",
    "show-size",
    "show-link",
    "show-line-breaks",
    "show-indent-guides",
    "preserve-expanded",
    "expand-empty",
    "copy-with-key",
    "readonly",
    "enable-undo",
    "max-undo-steps",
    "array-chunk-size",
    "data"
  ];
  var JsonEditor = class extends HTMLElementBase {
    static get observedAttributes() {
      return OBSERVED_ATTRIBUTES;
    }
    #options = { ...DEFAULT_OPTIONS };
    #document = new JsonDocument(null);
    #history = new History(DEFAULT_OPTIONS.maxUndoSteps);
    #renderer;
    #initialData = void 0;
    #cleanState = 0;
    #dirty = false;
    #themeSheet = null;
    #themeStyleElement = null;
    #themeApplied = false;
    #hasData = false;
    constructor() {
      super();
      const shadowRoot = this.attachShadow({ mode: "open" });
      if (supportsConstructableStylesheets && baseStyleSheet) {
        this.#themeSheet = new CSSStyleSheet();
        shadowRoot.adoptedStyleSheets = [baseStyleSheet, this.#themeSheet];
      } else {
        const baseStyles = document.createElement("style");
        baseStyles.textContent = BASE_STYLES;
        shadowRoot.appendChild(baseStyles);
        this.#themeStyleElement = document.createElement("style");
        shadowRoot.appendChild(this.#themeStyleElement);
      }
      this.#applyTheme(DEFAULT_OPTIONS.theme);
      const callbacks = {
        onSelect: (pointer) => this.#emitSelection(pointer),
        onToggle: () => void 0,
        onCommitValue: (pointer, value) => this.#commitValue(pointer, value),
        onCommitKey: (pointer, nextKey) => this.#commitKey(pointer, nextKey),
        onInput: (pointer, raw, value, valid) => this.#emitInput(pointer, raw, value, valid),
        onAddChild: (pointer) => this.#addChild(pointer),
        onDelete: (pointer) => this.#deletePointer(pointer),
        onDuplicate: (pointer) => this.#duplicate(pointer),
        onChangeType: (pointer, type) => this.#changeType(pointer, type),
        onUndo: () => this.undo(),
        onRedo: () => this.redo(),
        onReset: () => this.#reset(),
        onIndentChange: (indent) => {
          this.indent = indent;
        },
        onExpandedChange: (expanded) => {
          this.expanded = expanded;
        },
        onShowDetailsChange: (show) => {
          this.showDataTypes = show;
          this.showSize = show;
        }
      };
      this.#renderer = new Renderer(shadowRoot, this.#options, callbacks);
      this.#renderer.setHistoryState(false, false);
      this.#renderer.setData(void 0, false);
    }
    // ---------------------------------------------------------------------------
    // Attributes
    // ---------------------------------------------------------------------------
    attributeChangedCallback(name, _oldValue, newValue) {
      if (name === "data") {
        this.data = newValue;
        return;
      }
      if (newValue === null) {
        this.#applyDefault(name);
        return;
      }
      const value = newValue === "" || newValue === name ? "true" : newValue;
      switch (name) {
        case "indent":
          this.indent = value;
          return;
        case "expanded":
          this.expanded = value;
          return;
        case "theme":
          this.theme = value;
          return;
        case "show-data-types":
          this.showDataTypes = value;
          return;
        case "show-toolbar":
          this.showToolbar = value;
          return;
        case "expand-icon-type":
          this.expandIconType = value;
          return;
        case "show-copy":
          this.showCopy = value;
          return;
        case "show-size":
          this.showSize = value;
          return;
        case "show-link":
          this.showLink = value;
          return;
        case "show-line-breaks":
          this.showLineBreaks = value;
          return;
        case "show-indent-guides":
          this.showIndentGuides = value;
          return;
        case "preserve-expanded":
          this.preserveExpanded = value;
          return;
        case "expand-empty":
          this.expandEmpty = value;
          return;
        case "copy-with-key":
          this.copyWithKey = value;
          return;
        case "readonly":
          this.readonly = value;
          return;
        case "enable-undo":
          this.enableUndo = value;
          return;
        case "max-undo-steps":
          this.maxUndoSteps = value;
          return;
        case "array-chunk-size":
          this.arrayChunkSize = value;
          return;
        default:
          return;
      }
    }
    // ---------------------------------------------------------------------------
    // Properties
    // ---------------------------------------------------------------------------
    get options() {
      return { ...this.#options };
    }
    get data() {
      return this.#document.root;
    }
    set data(value) {
      this.#load(value, true);
    }
    set indent(value) {
      try {
        const indent = validatePositiveNumber(value);
        if (this.#options.indent === indent) return;
        this.#options.indent = indent;
        this.#renderer.setOptions(this.#options);
      } catch (error) {
        this.#warn(`indent: ${error.message}`);
      }
    }
    get indent() {
      return this.#options.indent;
    }
    set expanded(value) {
      try {
        const expanded = validateBooleanOrPositiveNumber(value);
        if (this.#options.expanded === expanded) return;
        this.#options.expanded = expanded;
        this.#renderer.setOptions(this.#options);
        this.#renderer.resetExpansion();
        this.#renderer.render();
      } catch (error) {
        this.#warn(`expanded: ${error.message}`);
      }
    }
    get expanded() {
      return this.#options.expanded;
    }
    set theme(value) {
      this.#applyTheme(value);
    }
    get theme() {
      return this.#options.theme;
    }
    set expandIconType(value) {
      try {
        const iconType = validateString(value);
        if (!["arrow", "square", "circle"].includes(iconType)) {
          throw new Error("should be one of arrow, square, circle");
        }
        if (this.#options.expandIconType === iconType) return;
        this.#options.expandIconType = iconType;
        this.#renderer.setOptions(this.#options);
      } catch (error) {
        this.#warn(`expandIconType: ${error.message}`);
      }
    }
    get expandIconType() {
      return this.#options.expandIconType;
    }
    set maxUndoSteps(value) {
      try {
        const steps = validatePositiveNumber(value);
        if (this.#options.maxUndoSteps === steps) return;
        this.#options.maxUndoSteps = Math.max(1, Math.floor(steps));
        this.#history.setLimit(this.#options.maxUndoSteps);
        this.#syncHistoryState();
      } catch (error) {
        this.#warn(`maxUndoSteps: ${error.message}`);
      }
    }
    get maxUndoSteps() {
      return this.#options.maxUndoSteps;
    }
    set arrayChunkSize(value) {
      try {
        const size = validatePositiveNumber(value);
        if (this.#options.arrayChunkSize === size) return;
        this.#options.arrayChunkSize = Math.max(1, Math.floor(size));
        this.#renderer.setOptions(this.#options);
      } catch (error) {
        this.#warn(`arrayChunkSize: ${error.message}`);
      }
    }
    get arrayChunkSize() {
      return this.#options.arrayChunkSize;
    }
    set showDataTypes(value) {
      this.#setBooleanOption("showDataTypes", value);
    }
    get showDataTypes() {
      return this.#options.showDataTypes;
    }
    set showToolbar(value) {
      this.#setBooleanOption("showToolbar", value);
    }
    get showToolbar() {
      return this.#options.showToolbar;
    }
    set showCopy(value) {
      this.#setBooleanOption("showCopy", value);
    }
    get showCopy() {
      return this.#options.showCopy;
    }
    set showSize(value) {
      this.#setBooleanOption("showSize", value);
    }
    get showSize() {
      return this.#options.showSize;
    }
    set showLink(value) {
      this.#setBooleanOption("showLink", value);
    }
    get showLink() {
      return this.#options.showLink;
    }
    set showLineBreaks(value) {
      this.#setBooleanOption("showLineBreaks", value);
    }
    get showLineBreaks() {
      return this.#options.showLineBreaks;
    }
    set showIndentGuides(value) {
      this.#setBooleanOption("showIndentGuides", value);
    }
    get showIndentGuides() {
      return this.#options.showIndentGuides;
    }
    set preserveExpanded(value) {
      this.#setBooleanOption("preserveExpanded", value);
    }
    get preserveExpanded() {
      return this.#options.preserveExpanded;
    }
    set expandEmpty(value) {
      this.#setBooleanOption("expandEmpty", value, true);
    }
    get expandEmpty() {
      return this.#options.expandEmpty;
    }
    set copyWithKey(value) {
      this.#setBooleanOption("copyWithKey", value);
    }
    get copyWithKey() {
      return this.#options.copyWithKey;
    }
    set readonly(value) {
      this.#setBooleanOption("readonly", value);
    }
    get readonly() {
      return this.#options.readonly;
    }
    set enableUndo(value) {
      this.#setBooleanOption("enableUndo", value);
    }
    get enableUndo() {
      return this.#options.enableUndo;
    }
    // ---------------------------------------------------------------------------
    // Public methods
    // ---------------------------------------------------------------------------
    getData() {
      return this.#document.root;
    }
    getDataAsText(indent = this.#options.indent) {
      const spaces = Number.isFinite(indent) ? Math.max(0, Math.floor(indent)) : this.#options.indent;
      return JSON.stringify(this.#document.root, null, spaces) ?? "null";
    }
    download(filename = "data.json", indent = this.#options.indent) {
      if (typeof document === "undefined" || typeof Blob === "undefined" || typeof URL === "undefined" || typeof URL.createObjectURL !== "function") {
        this.#warn("download: file downloads are not supported in this environment");
        return;
      }
      const blob = new Blob([this.getDataAsText(indent)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL?.(url), 0);
    }
    get isDirty() {
      return this.#dirty;
    }
    markClean() {
      this.#cleanState = this.#history.currentState;
      this.#syncDirty();
    }
    setData(value) {
      this.#load(value, true);
    }
    getValue(pointer) {
      return this.#document.get(pointer);
    }
    setValue(pointer, value) {
      if (!this.#isJson(value)) return;
      try {
        this.#commitValue(pointer, cloneJsonValue(value));
      } catch (error) {
        this.#warn(`value: ${error.message}`);
      }
    }
    insert(pointer, value) {
      if (!this.#isJson(value)) return;
      try {
        const inserted = cloneJsonValue(value);
        const parent = parentPointer(pointer);
        const operation = this.#document.insert(pointer, inserted);
        this.#record(operation);
        this.#renderer.setRoot(this.#document.root);
        this.#renderer.refreshRow(parent);
        this.#renderer.expandTo(operation.pointer);
        this.#renderer.setSelection(operation.pointer, { emit: false });
        this.#emitChange("insert", operation.pointer, inserted);
      } catch (error) {
        this.#warn(`insert: ${error.message}`);
      }
    }
    removeValue(pointer) {
      this.#deletePointer(pointer);
    }
    renameKey(pointer, nextKey) {
      this.#commitKey(pointer, nextKey);
    }
    undo() {
      if (!this.#options.enableUndo) return;
      const operation = this.#history.undo();
      if (!operation) return;
      try {
        this.#document.revert(operation);
        this.#renderer.setRoot(this.#document.root);
        this.#renderer.render();
        this.#syncHistoryState();
        this.#syncDirty();
        this.#emitOperationChange(operation, "undo");
      } catch (error) {
        this.#warn(`undo: ${error.message}`);
      }
    }
    redo() {
      if (!this.#options.enableUndo) return;
      const operation = this.#history.redo();
      if (!operation) return;
      try {
        this.#document.apply(operation);
        this.#renderer.setRoot(this.#document.root);
        this.#renderer.render();
        this.#syncHistoryState();
        this.#syncDirty();
        this.#emitOperationChange(operation, "redo");
      } catch (error) {
        this.#warn(`redo: ${error.message}`);
      }
    }
    expandAll() {
      this.expanded = true;
    }
    collapseAll() {
      this.expanded = 0;
    }
    expandTo(pointer) {
      try {
        this.#renderer.expandTo(pointer);
      } catch (error) {
        this.#warn(`expandTo: ${error.message}`);
      }
    }
    select(pointer) {
      try {
        this.#renderer.expandTo(pointer);
        this.#renderer.setSelection(pointer, { focus: true, emit: true });
      } catch (error) {
        this.#warn(`select: ${error.message}`);
      }
    }
    beginEdit(pointer) {
      try {
        this.#renderer.expandTo(pointer);
        this.#renderer.beginEditValue(pointer);
      } catch (error) {
        this.#warn(`beginEdit: ${error.message}`);
      }
    }
    search(term) {
      this.#renderer.search(term);
    }
    clearSearch() {
      this.#renderer.search("");
    }
    // ---------------------------------------------------------------------------
    // Lifecycle
    // ---------------------------------------------------------------------------
    connectedCallback() {
      if (this.#hasData) return;
      const content = this.textContent?.trim() ?? "";
      if (content) {
        this.textContent = "";
        this.data = content;
      }
    }
    disconnectedCallback() {
      this.#renderer.destroy();
    }
    // ---------------------------------------------------------------------------
    // Internal state helpers
    // ---------------------------------------------------------------------------
    #setBooleanOption(name, value, reRender = false) {
      try {
        const parsed = validateBoolean(value);
        if (this.#options[name] === parsed) return;
        this.#options[name] = parsed;
        this.#renderer.setOptions(this.#options);
        if (reRender) this.#renderer.render();
        this.#syncHistoryState();
      } catch (error) {
        this.#warn(`${name}: ${error.message}`);
      }
    }
    #applyDefault(attribute) {
      switch (attribute) {
        case "indent":
          this.indent = DEFAULT_OPTIONS.indent;
          return;
        case "expanded":
          this.expanded = DEFAULT_OPTIONS.expanded;
          return;
        case "theme":
          this.theme = DEFAULT_OPTIONS.theme;
          return;
        case "show-data-types":
          this.showDataTypes = DEFAULT_OPTIONS.showDataTypes;
          return;
        case "show-toolbar":
          this.showToolbar = DEFAULT_OPTIONS.showToolbar;
          return;
        case "expand-icon-type":
          this.expandIconType = DEFAULT_OPTIONS.expandIconType;
          return;
        case "show-copy":
          this.showCopy = DEFAULT_OPTIONS.showCopy;
          return;
        case "show-size":
          this.showSize = DEFAULT_OPTIONS.showSize;
          return;
        case "show-link":
          this.showLink = DEFAULT_OPTIONS.showLink;
          return;
        case "show-line-breaks":
          this.showLineBreaks = DEFAULT_OPTIONS.showLineBreaks;
          return;
        case "show-indent-guides":
          this.showIndentGuides = DEFAULT_OPTIONS.showIndentGuides;
          return;
        case "preserve-expanded":
          this.preserveExpanded = DEFAULT_OPTIONS.preserveExpanded;
          return;
        case "expand-empty":
          this.expandEmpty = DEFAULT_OPTIONS.expandEmpty;
          return;
        case "copy-with-key":
          this.copyWithKey = DEFAULT_OPTIONS.copyWithKey;
          return;
        case "readonly":
          this.readonly = DEFAULT_OPTIONS.readonly;
          return;
        case "enable-undo":
          this.enableUndo = DEFAULT_OPTIONS.enableUndo;
          return;
        case "max-undo-steps":
          this.maxUndoSteps = DEFAULT_OPTIONS.maxUndoSteps;
          return;
        case "array-chunk-size":
          this.arrayChunkSize = DEFAULT_OPTIONS.arrayChunkSize;
          return;
        default:
          return;
      }
    }
    #applyTheme(theme) {
      if (this.#themeApplied && this.#options.theme === theme) return;
      try {
        let resolved = theme;
        if (typeof theme === "string") {
          const trimmed = theme.trim();
          if (trimmed.startsWith("{")) {
            const parsed = JSON.parse(trimmed);
            if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
              resolved = parsed;
            }
          }
        }
        const css = `${themeStyles(resolved)}:host{--je-fg:${themeForegroundColor(resolved)};}`;
        if (this.#themeSheet) {
          this.#themeSheet.replaceSync(css);
        } else if (this.#themeStyleElement) {
          this.#themeStyleElement.textContent = css;
        }
        this.#options.theme = resolved;
        this.#themeApplied = true;
      } catch (error) {
        this.#warn(`theme: ${error.message}`);
      }
    }
    #load(value, resetHistory) {
      if (value === null || value === void 0) {
        this.#document = new JsonDocument(null);
        this.#initialData = void 0;
        this.#hasData = false;
        if (resetHistory) this.#history.clear();
        this.#cleanState = this.#history.currentState;
        this.#renderer.setRoot(void 0);
        this.#renderer.setData(void 0, this.#options.preserveExpanded);
        this.#syncHistoryState();
        this.#syncDirty();
        return;
      }
      let documentValue;
      try {
        const parsed = this.#parseData(value);
        assertJsonValue(parsed);
        if (this.#hasData && JSON.stringify(parsed) === JSON.stringify(this.#document.root)) {
          return;
        }
        documentValue = typeof value === "string" ? parsed : cloneJsonValue(parsed);
        this.#initialData = cloneJsonValue(documentValue);
      } catch (error) {
        this.#warn(`data: ${error.message}`);
        return;
      }
      this.#document = new JsonDocument(documentValue);
      if (resetHistory) this.#history.clear();
      this.#cleanState = this.#history.currentState;
      this.#hasData = true;
      this.#renderer.setRoot(documentValue);
      this.#renderer.setData(documentValue, this.#options.preserveExpanded);
      this.#syncHistoryState();
      this.#syncDirty();
    }
    #parseData(value) {
      if (value === null || value === void 0) return null;
      if (typeof value === "string") {
        const trimmed = value.trim();
        if (trimmed === "") return "";
        try {
          return JSON.parse(trimmed);
        } catch {
          return value;
        }
      }
      return value;
    }
    #isJson(value) {
      try {
        assertJsonValue(value);
        return true;
      } catch (error) {
        this.#warn(`value: ${error.message}`);
        return false;
      }
    }
    #record(operation) {
      this.#history.push(operation);
      this.#syncHistoryState();
      this.#syncDirty();
    }
    #syncHistoryState() {
      const allowHistory = this.#options.enableUndo && !this.#options.readonly;
      this.#renderer.setHistoryState(allowHistory && this.#history.canUndo, allowHistory && this.#history.canRedo);
    }
    #syncDirty() {
      const dirty = this.#history.currentState !== this.#cleanState;
      if (dirty === this.#dirty) return;
      this.#dirty = dirty;
      this.#emitDirty(dirty);
    }
    #warn(message) {
      console.warn(`JsonEditor${this.id ? ` (${this.id})` : ""}: ${message}`);
    }
    // ---------------------------------------------------------------------------
    // Editing operations
    // ---------------------------------------------------------------------------
    #commitValue(pointer, value) {
      try {
        const previous = this.#document.get(pointer);
        if (Object.is(previous, value)) {
          this.#renderer.setSelection(pointer, { emit: false });
          return;
        }
        const operation = this.#document.set(pointer, value);
        this.#record(operation);
        this.#renderer.setRoot(this.#document.root);
        this.#renderer.updateLeafRow(pointer);
        this.#renderer.setSelection(pointer, { emit: false });
        this.#emitChange("update", pointer, value, operation.previous);
      } catch (error) {
        this.#warn(`update: ${error.message}`);
      }
    }
    #commitKey(pointer, nextKey) {
      if (nextKey === "") {
        this.#warn("rename: A key must not be empty");
        return;
      }
      try {
        if (lastSegment(pointer) === nextKey) return;
        const parent = parentPointer(pointer);
        const value = this.#document.get(pointer);
        const operation = this.#document.rename(pointer, nextKey);
        this.#record(operation);
        this.#renderer.setRoot(this.#document.root);
        this.#renderer.refreshRow(parent);
        const nextPointer = childPointer(parent, nextKey);
        this.#renderer.setSelection(nextPointer, { emit: false });
        this.#emitChange("rename", nextPointer, value);
      } catch (error) {
        this.#warn(`rename: ${error.message}`);
      }
    }
    #addChild(pointer) {
      try {
        const parent = this.#document.get(pointer);
        const parentPointerValue = pointer;
        const value = "";
        let key;
        if (Array.isArray(parent)) {
          key = String(parent.length);
        } else if (isJsonObject(parent)) {
          key = uniqueKey(parent);
        } else {
          this.#warn("add: only objects and arrays can contain children");
          return;
        }
        const newPointer = childPointer(parentPointerValue, key);
        const operation = this.#document.insert(newPointer, value);
        this.#record(operation);
        this.#renderer.setRoot(this.#document.root);
        this.#renderer.refreshRow(parentPointerValue);
        this.#renderer.expandTo(operation.pointer);
        this.#renderer.setSelection(operation.pointer, { focus: true, emit: false });
        this.#emitChange("insert", operation.pointer, value);
        if (Array.isArray(parent)) {
          this.#renderer.beginEditValue(operation.pointer);
        } else {
          this.#renderer.beginEditKey(operation.pointer);
        }
      } catch (error) {
        this.#warn(`add: ${error.message}`);
      }
    }
    #deletePointer(pointer) {
      if (pointer === "") {
        this.#warn("delete: the root value cannot be deleted");
        return;
      }
      try {
        const parent = parentPointer(pointer);
        const value = this.#document.get(pointer);
        const operation = this.#document.delete(pointer);
        this.#record(operation);
        this.#renderer.setRoot(this.#document.root);
        this.#renderer.refreshRow(parent);
        this.#renderer.setSelection(parent, { focus: true, emit: false });
        this.#emitChange("delete", pointer, value);
      } catch (error) {
        this.#warn(`delete: ${error.message}`);
      }
    }
    #duplicate(pointer) {
      if (pointer === "") {
        this.#warn("duplicate: the root value cannot be duplicated");
        return;
      }
      try {
        const value = cloneJsonValue(this.#document.get(pointer));
        const parent = parentPointer(pointer);
        const parentValue = this.#document.get(parent);
        let target;
        if (Array.isArray(parentValue)) {
          target = childPointer(parent, Number(lastSegment(pointer)) + 1);
        } else if (isJsonObject(parentValue)) {
          target = childPointer(parent, uniqueKey(parentValue, `${lastSegment(pointer)}Copy`));
        } else {
          this.#warn("duplicate: unsupported parent");
          return;
        }
        const operation = this.#document.insert(target, value);
        this.#record(operation);
        this.#renderer.setRoot(this.#document.root);
        this.#renderer.refreshRow(parent);
        this.#renderer.expandTo(operation.pointer);
        this.#renderer.setSelection(operation.pointer, { focus: true, emit: false });
        this.#emitChange("insert", operation.pointer, value);
      } catch (error) {
        this.#warn(`duplicate: ${error.message}`);
      }
    }
    #changeType(pointer, type) {
      try {
        const previous = this.#document.get(pointer);
        if (jsonTypeOf(previous) === type) return;
        const value = convertValue(previous, type);
        const operation = this.#document.set(pointer, value);
        this.#record(operation);
        this.#renderer.setRoot(this.#document.root);
        this.#renderer.refreshRow(pointer);
        this.#renderer.setSelection(pointer, { emit: false });
        this.#emitChange("typechange", pointer, value, previous);
      } catch (error) {
        this.#warn(`type: ${error.message}`);
      }
    }
    #reset() {
      const initial = this.#initialData === void 0 ? void 0 : cloneJsonValue(this.#initialData);
      this.#document = new JsonDocument(initial ?? null);
      this.#history.clear();
      this.#cleanState = this.#history.currentState;
      this.#renderer.setRoot(initial);
      this.#renderer.setData(initial, this.#options.preserveExpanded);
      this.#syncHistoryState();
      this.#syncDirty();
      this.#emitChange("reset", "", this.#document.root);
    }
    // ---------------------------------------------------------------------------
    // Events
    // ---------------------------------------------------------------------------
    #emitChange(operation, pointer, value, previous) {
      const detail = {
        operation,
        pointer,
        data: this.#document.root
      };
      if (value !== void 0) detail.value = value;
      if (previous !== void 0) detail.previous = previous;
      this.dispatchEvent(new CustomEvent("json-change", { detail, bubbles: true, composed: true }));
    }
    #emitOperationChange(operation, type) {
      const pointer = operationPointer(operation, type);
      let value;
      try {
        value = this.#document.get(pointer);
      } catch {
        value = void 0;
      }
      this.#emitChange(type, pointer, value);
    }
    #emitInput(pointer, raw, value, valid) {
      const detail = { pointer, raw, valid };
      if (value !== void 0) detail.value = value;
      this.dispatchEvent(new CustomEvent("json-input", { detail, bubbles: true, composed: true }));
    }
    #emitDirty(dirty) {
      const detail = { dirty };
      this.dispatchEvent(new CustomEvent("json-dirty", { detail, bubbles: true, composed: true }));
    }
    #emitSelection(pointer) {
      let value = null;
      if (pointer !== null) {
        try {
          value = this.#document.get(pointer);
        } catch {
          value = null;
        }
      }
      const detail = { pointer, value };
      this.dispatchEvent(
        new CustomEvent("json-selection", { detail, bubbles: true, composed: true })
      );
    }
  };
  function convertValue(value, type) {
    switch (type) {
      case "string":
        if (typeof value === "string") return value;
        if (isContainer(value)) return "";
        return String(value);
      case "number": {
        if (typeof value === "number") return value;
        if (typeof value === "string") {
          const parsed = parseJsonNumber(value);
          if (parsed !== null) return parsed;
        }
        return 0;
      }
      case "boolean":
        if (typeof value === "boolean") return value;
        if (typeof value === "string") {
          if (value.trim() === "true") return true;
          if (value.trim() === "false") return false;
        }
        return Boolean(value);
      case "null":
        return null;
      case "object":
        return isJsonObject(value) ? value : {};
      case "array":
        return Array.isArray(value) ? value : [];
      default:
        return value;
    }
  }
  function operationPointer(operation, direction) {
    switch (operation.kind) {
      case "rename":
        return childPointer(operation.parent, direction === "undo" ? operation.previousKey : operation.nextKey);
      default:
        return operation.pointer;
    }
  }
  if (typeof customElements !== "undefined" && !customElements.get("andypf-json-editor")) {
    customElements.define("andypf-json-editor", JsonEditor);
  }

  // demo/main.ts
  var DEFAULT_OPTIONS2 = {
    indent: 2,
    expanded: 2,
    theme: "default-light",
    showDataTypes: true,
    showToolbar: true,
    expandIconType: "arrow",
    showCopy: true,
    showSize: true,
    showLink: true,
    showLineBreaks: false,
    showIndentGuides: true,
    preserveExpanded: false,
    expandEmpty: true,
    copyWithKey: false,
    readonly: false,
    enableUndo: true,
    maxUndoSteps: 200,
    arrayChunkSize: 100
  };
  var SAMPLE = {
    name: "json-editor",
    version: "1.1.2",
    description: "A fast, embeddable JSON editor built as a Web Component.",
    active: true,
    stars: 113,
    license: null,
    tags: ["json", "editor", "web-component"],
    maintainer: {
      name: "Andreas",
      website: "https://github.com/andypf"
    },
    settings: {
      theme: "default-light",
      features: {
        undo: true,
        search: true,
        indentGuides: true
      },
      limits: {
        maxDepth: 8,
        maxItems: 1e3
      }
    },
    multiline: "First line\nSecond line\nThird line",
    longText: "A long string shows how the inline editor wraps instead of overflowing the tree. Edit it, press Shift+Enter for a line break, and use Tab to commit and move on.",
    emptyObject: {},
    emptyArray: [],
    ratio: 0.75
  };
  function query(selector) {
    const element = document.querySelector(selector);
    if (!element) throw new Error(`Missing element: ${selector}`);
    return element;
  }
  var editor = query("#editor");
  var themeSelect = query("#theme");
  var expandedSelect = query("#expanded");
  var optionsForm = query("#options-form");
  var iconRadios = Array.from(document.querySelectorAll('input[name="expand-icon"]'));
  var modeChip = query("#mode-chip");
  var dirtyChip = query("#dirty-chip");
  var dirtyLabel = query("#dirty-label");
  var selectionStatus = query("#selection-status");
  var changeStatus = query("#change-status");
  var markSavedButton = query("#mark-saved");
  var downloadButton = query("#download");
  var resetDataButton = query("#reset-data");
  var resetOptionsButton = query("#reset-options");
  var jumpOutputButton = query("#jump-output");
  var outputCard = query("#output-card");
  var optionsPanel = query(".options-panel");
  var desktopOptions = window.matchMedia("(min-width: 1081px)");
  function syncOptionsPanel() {
    if (desktopOptions.matches) optionsPanel.open = true;
  }
  desktopOptions.addEventListener("change", syncOptionsPanel);
  syncOptionsPanel();
  var outputJson = query("#output-json");
  var outputHtml = query("#output-html");
  var source = query("#source");
  var sourceError = query("#source-error");
  var copyOutputButton = query("#copy-output");
  var tabs = Array.from(document.querySelectorAll(".tab"));
  var tabList = query(".tabs");
  var panels = /* @__PURE__ */ new Map();
  for (const tab of tabs) {
    const panelId = tab.getAttribute("aria-controls");
    if (!panelId) continue;
    const panel = document.getElementById(panelId);
    if (panel) panels.set(tab.id, panel);
  }
  var params = new URLSearchParams(window.location.search);
  var requestedTheme = params.get("theme");
  var initialTheme = requestedTheme && availableThemes.includes(requestedTheme) ? requestedTheme : DEFAULT_OPTIONS2.theme;
  var initialOptions = {
    ...DEFAULT_OPTIONS2,
    theme: initialTheme,
    readonly: params.get("readonly") === "1"
  };
  var applyingOptions = false;
  var sourceTimer;
  var copyTimer;
  function setOption(key, value) {
    ;
    editor[key] = value;
    if (!applyingOptions) updateDerivedUI();
  }
  function applyOptions(options) {
    applyingOptions = true;
    for (const [key, value] of Object.entries(options)) {
      ;
      editor[key] = value;
    }
    applyingOptions = false;
    syncOptionsUI();
    updateDerivedUI();
  }
  function syncOptionsUI() {
    const options = editor.options;
    themeSelect.value = typeof options.theme === "string" ? options.theme : "";
    expandedSelect.value = options.expanded === true ? "true" : options.expanded === false ? "false" : String(options.expanded);
    for (const input of document.querySelectorAll("input[data-number-option]")) {
      const key = input.dataset.numberOption;
      if (key) input.value = String(options[key]);
    }
    for (const input of document.querySelectorAll("input[data-option]")) {
      const key = input.dataset.option;
      if (key) input.checked = options[key];
    }
    for (const radio of iconRadios) {
      radio.checked = radio.value === options.expandIconType;
    }
    updateDirty();
    updateMode();
  }
  function updateDerivedUI() {
    updateMode();
    updateDirty();
    renderHtml();
  }
  function updateDirty() {
    const dirty = editor.isDirty;
    dirtyLabel.textContent = dirty ? "Unsaved changes" : "Saved";
    dirtyChip.classList.toggle("chip-dirty", dirty);
    dirtyChip.classList.toggle("chip-saved", !dirty);
    markSavedButton.disabled = !dirty;
  }
  function updateMode() {
    const readonly = editor.readonly;
    modeChip.textContent = readonly ? "Read only" : "Editable";
    modeChip.classList.toggle("readonly", readonly);
  }
  function escapeAttribute(value) {
    return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function escapeContent(value) {
    return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function attributeName(key) {
    return key.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
  }
  function renderHtml() {
    const options = editor.options;
    const attributes = Object.entries(options).map(([key, value]) => {
      const serialized = typeof value === "object" && value !== null ? JSON.stringify(value) : String(value);
      return `  ${attributeName(key)}="${escapeAttribute(serialized)}"`;
    }).join("\n");
    outputHtml.textContent = `<andypf-json-editor
${attributes}
>
${escapeContent(
      editor.getDataAsText(2)
    )}
</andypf-json-editor>`;
  }
  function renderJson() {
    outputJson.textContent = editor.getDataAsText(2);
  }
  function syncSource(force = false) {
    if (!force && (document.activeElement === source || sourceError.textContent !== "")) return;
    source.value = editor.getDataAsText(2);
  }
  function renderOutputs() {
    renderJson();
    renderHtml();
    syncSource();
  }
  function normalizeSourceValue(value) {
    if (value === null) return "null";
    if (typeof value === "string") return JSON.stringify(value);
    return value;
  }
  function applySource() {
    if (sourceTimer !== void 0) {
      window.clearTimeout(sourceTimer);
      sourceTimer = void 0;
    }
    const text = source.value.trim();
    if (!text) {
      sourceError.textContent = "JSON source is empty.";
      return;
    }
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch (error) {
      sourceError.textContent = `Invalid JSON: ${error.message}`;
      return;
    }
    try {
      editor.data = normalizeSourceValue(parsed);
      editor.markClean();
      sourceError.textContent = "";
      renderJson();
      renderHtml();
      updateDirty();
      updateMode();
      selectionStatus.textContent = "Selected: none";
      changeStatus.textContent = "Last change: source loaded";
    } catch (error) {
      sourceError.textContent = `Cannot load JSON: ${error.message}`;
    }
  }
  function activateTab(tab, focus = false) {
    for (const item of tabs) {
      const selected = item === tab;
      item.setAttribute("aria-selected", String(selected));
      item.tabIndex = selected ? 0 : -1;
      const panel = panels.get(item.id);
      if (panel) panel.hidden = !selected;
    }
    if (focus) tab.focus();
  }
  async function copyText(text) {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
    }
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const copied = typeof document.execCommand === "function" ? document.execCommand("copy") : false;
      area.remove();
      return copied;
    } catch {
      return false;
    }
  }
  function resetData() {
    editor.data = SAMPLE;
    editor.markClean();
    sourceError.textContent = "";
    syncSource(true);
    renderOutputs();
    updateDirty();
    updateMode();
    selectionStatus.textContent = "Selected: none";
    changeStatus.textContent = "Last change: data reset";
  }
  for (const theme of availableThemes) {
    const option = document.createElement("option");
    option.value = theme;
    option.textContent = theme;
    themeSelect.appendChild(option);
  }
  themeSelect.addEventListener("change", () => {
    setOption("theme", themeSelect.value);
  });
  expandedSelect.addEventListener("change", () => {
    const value = expandedSelect.value;
    setOption("expanded", value === "true" ? true : value === "false" ? false : Number(value));
  });
  for (const radio of iconRadios) {
    radio.addEventListener("change", () => {
      if (radio.checked) setOption("expandIconType", radio.value);
    });
  }
  for (const input of document.querySelectorAll("input[data-option]")) {
    const key = input.dataset.option;
    if (!key) continue;
    input.addEventListener("change", () => setOption(key, input.checked));
  }
  for (const input of document.querySelectorAll("input[data-number-option]")) {
    const key = input.dataset.numberOption;
    if (!key) continue;
    input.addEventListener("input", () => {
      const value = Number(input.value);
      const minimum = Number(input.min || 0);
      if (!Number.isFinite(value) || value < minimum) return;
      setOption(key, value);
    });
  }
  var presets = {
    default: () => ({ ...DEFAULT_OPTIONS2, theme: "default-light" }),
    review: () => ({
      ...editor.options,
      readonly: true,
      showToolbar: true,
      showCopy: true,
      showLink: true
    }),
    compact: () => ({
      ...editor.options,
      expanded: 1,
      indent: 1,
      showToolbar: false,
      showDataTypes: false,
      showSize: false,
      showLineBreaks: false,
      showIndentGuides: false
    })
  };
  for (const button of document.querySelectorAll("[data-preset]")) {
    button.addEventListener("click", () => {
      const preset = presets[button.dataset.preset ?? ""];
      if (preset) applyOptions(preset());
    });
  }
  resetOptionsButton.addEventListener("click", () => {
    applyOptions({ ...DEFAULT_OPTIONS2, theme: "default-light" });
  });
  resetDataButton.addEventListener("click", resetData);
  markSavedButton.addEventListener("click", () => {
    editor.markClean();
    updateDirty();
  });
  downloadButton.addEventListener("click", () => {
    editor.download("json-editor-demo.json");
  });
  jumpOutputButton.addEventListener("click", () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    outputCard.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start"
    });
  });
  optionsForm.addEventListener("submit", (event) => {
    event.preventDefault();
  });
  for (const tab of tabs) {
    tab.addEventListener("click", () => activateTab(tab));
  }
  tabList.addEventListener("keydown", (event) => {
    const target = event.target?.closest(".tab");
    if (!target) return;
    const index = tabs.indexOf(target);
    if (index < 0) return;
    let next;
    if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = tabs.length - 1;
    else return;
    event.preventDefault();
    activateTab(tabs[next], true);
  });
  copyOutputButton.addEventListener("click", async () => {
    const activeTab = tabs.find((tab) => tab.getAttribute("aria-selected") === "true");
    let text;
    if (activeTab?.id === "tab-source") text = source.value;
    else if (activeTab?.id === "tab-html") text = outputHtml.textContent ?? "";
    else text = outputJson.textContent ?? "";
    const copied = await copyText(text);
    copyOutputButton.textContent = copied ? "Copied" : "Copy failed";
    window.clearTimeout(copyTimer);
    copyTimer = window.setTimeout(() => {
      copyOutputButton.textContent = "Copy";
    }, 1200);
  });
  source.addEventListener("input", () => {
    sourceError.textContent = "";
    if (sourceTimer !== void 0) window.clearTimeout(sourceTimer);
    sourceTimer = window.setTimeout(applySource, 220);
  });
  source.addEventListener("blur", () => {
    if (sourceTimer !== void 0) applySource();
  });
  source.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
      event.preventDefault();
      applySource();
    }
  });
  editor.addEventListener("json-change", (event) => {
    const detail = event.detail;
    changeStatus.textContent = `Last change: ${detail.operation} ${detail.pointer || "/"}`;
    sourceError.textContent = "";
    renderOutputs();
    updateDirty();
  });
  editor.addEventListener("json-dirty", () => {
    updateDirty();
  });
  editor.addEventListener("json-selection", (event) => {
    const detail = event.detail;
    selectionStatus.textContent = `Selected: ${detail.pointer ?? "none"}`;
  });
  applyOptions(initialOptions);
  editor.data = SAMPLE;
  editor.markClean();
  syncSource(true);
  renderOutputs();
  updateDirty();
  updateMode();
  selectionStatus.textContent = "Selected: none";
  changeStatus.textContent = "Last change: initial data";
})();
