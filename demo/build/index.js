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
  // css-inline:/home/andypf/Dev/json-editor/src/styles.css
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
    version: "1.1.1",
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
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiY3NzLWlubGluZTovaG9tZS9hbmR5cGYvRGV2L2pzb24tZWRpdG9yL3NyYy9zdHlsZXMuY3NzIiwgIi4uLy4uL3NyYy9oaXN0b3J5LnRzIiwgIi4uLy4uL3NyYy92YWx1ZS50cyIsICIuLi8uLi9zcmMvanNvbi1wb2ludGVyLnRzIiwgIi4uLy4uL3NyYy9tb2RlbC50cyIsICIuLi8uLi9zcmMvcmVuZGVyZXIvcm93LnRzIiwgIi4uLy4uL3NyYy9yZW5kZXJlci90b29sYmFyLnRzIiwgIi4uLy4uL3NyYy9yZW5kZXJlci9yZW5kZXJlci50cyIsICIuLi8uLi9zcmMvdGhlbWVzLnRzIiwgIi4uLy4uL3NyYy92YWxpZGF0b3IudHMiLCAiLi4vLi4vc3JjL2NvbXBvbmVudC50cyIsICIuLi9tYWluLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyI6aG9zdHtkaXNwbGF5OmJsb2NrO21pbi13aWR0aDowOy0tamUtZmc6dmFyKC0tYmFzZTA3KX06aG9zdChbaGlkZGVuXSl7ZGlzcGxheTpub25lfS5jb250YWluZXJ7YmFja2dyb3VuZC1jb2xvcjp2YXIoLS1iYXNlMDApO2NvbG9yOnZhcigtLWplLWZnKTtwYWRkaW5nOjEwcHg7bGV0dGVyLXNwYWNpbmc6MC41cHg7Zm9udC1mYW1pbHk6bW9ub3NwYWNlO2JvcmRlci1yYWRpdXM6M3B4fS50b29sYmFye2Rpc3BsYXk6ZmxleDthbGlnbi1pdGVtczpjZW50ZXI7ZmxleC13cmFwOndyYXA7bWFyZ2luLWJvdHRvbToxMHB4O3BhZGRpbmctYm90dG9tOjhweDtib3JkZXItYm90dG9tOjFweCBzb2xpZCB2YXIoLS1iYXNlMDIpO2dhcDo2cHggMTBweH0udG9vbGJhciAub3B0aW9ucywudG9vbGJhciAuc2VhcmNoLXdyYXBwZXJ7ZGlzcGxheTpmbGV4O2FsaWduLWl0ZW1zOmNlbnRlcn0udG9vbGJhciAub3B0aW9uc3tnYXA6NnB4O2ZsZXgtd3JhcDp3cmFwO2ZsZXg6MCAxIGF1dG99LnRvb2xiYXIgLnRvb2xiYXItZ3JvdXB7ZGlzcGxheTpmbGV4O2FsaWduLWl0ZW1zOmNlbnRlcjtnYXA6MnB4fS50b29sYmFyIC5vcHRpb25zIC50b29sYmFyLWdyb3VwKy50b29sYmFyLWdyb3Vwe21hcmdpbi1sZWZ0OjJweDtwYWRkaW5nLWxlZnQ6OHB4O2JvcmRlci1sZWZ0OjFweCBzb2xpZCB2YXIoLS1iYXNlMDIpfS50b29sYmFyLWZvb3RlcnttYXJnaW4tbGVmdDphdXRvfS50b29sYmFyIC5pY29uLXdyYXBwZXJ7d2lkdGg6MjhweDtoZWlnaHQ6MjhweDtkaXNwbGF5OmZsZXg7YWxpZ24taXRlbXM6Y2VudGVyO2p1c3RpZnktY29udGVudDpjZW50ZXI7cGFkZGluZzowO2JhY2tncm91bmQ6dHJhbnNwYXJlbnQ7Ym9yZGVyOjFweCBzb2xpZCB0cmFuc3BhcmVudDtib3JkZXItcmFkaXVzOjZweDtjdXJzb3I6cG9pbnRlcjtjb2xvcjp2YXIoLS1qZS1mZyk7Zm9udDppbmhlcml0O3RyYW5zaXRpb246YmFja2dyb3VuZC1jb2xvciAwLjEycyBlYXNlLGJvcmRlci1jb2xvciAwLjEycyBlYXNlfS50b29sYmFyIC5pY29uLXdyYXBwZXI6aG92ZXJ7YmFja2dyb3VuZC1jb2xvcjpyZ2JhKDEyNywxMjcsMTI3LDAuMTIpO2JhY2tncm91bmQtY29sb3I6Y29sb3ItbWl4KGluIHNyZ2IsdmFyKC0tamUtZmcpIDEyJSx0cmFuc3BhcmVudCk7Ym9yZGVyLWNvbG9yOnZhcigtLWJhc2UwMil9LnRvb2xiYXIgLmljb24td3JhcHBlcjphY3RpdmV7YmFja2dyb3VuZC1jb2xvcjpyZ2JhKDEyNywxMjcsMTI3LDAuMik7YmFja2dyb3VuZC1jb2xvcjpjb2xvci1taXgoaW4gc3JnYix2YXIoLS1qZS1mZykgMjAlLHRyYW5zcGFyZW50KX0udG9vbGJhciAuaWNvbi13cmFwcGVyOmZvY3VzLXZpc2libGV7b3V0bGluZToycHggc29saWQgdmFyKC0tamUtZmcpO291dGxpbmUtb2Zmc2V0OjFweDtib3JkZXItcmFkaXVzOjZweH0udG9vbGJhciAuaWNvbi13cmFwcGVyOmZpcnN0LWNoaWxke21hcmdpbi1sZWZ0OjB9LnRvb2xiYXIgLmljb24td3JhcHBlcjpkaXNhYmxlZHtvcGFjaXR5OjAuMzU7Y3Vyc29yOmRlZmF1bHR9LnRvb2xiYXIgLmljb24td3JhcHBlciBzdmd7ZGlzcGxheTpibG9jazt3aWR0aDoxNnB4O2hlaWdodDoxNnB4fS50b29sYmFyIC5zZWFyY2guaWNvbntjb2xvcjp2YXIoLS1qZS1mZyk7bWFyZ2luLXJpZ2h0OjZweDtvcGFjaXR5OjAuOH0udG9vbGJhciAuc2VhcmNoLXdyYXBwZXJ7Z2FwOjZweDtiYWNrZ3JvdW5kOnRyYW5zcGFyZW50O2JvcmRlcjoxcHggc29saWQgdmFyKC0tYmFzZTAyKTtib3JkZXItcmFkaXVzOjZweDtwYWRkaW5nOjAgOXB4O2hlaWdodDoyOHB4O2ZsZXg6MSAxIDE2MHB4O21pbi13aWR0aDoxMTBweDttYXgtd2lkdGg6MzYwcHg7dHJhbnNpdGlvbjpib3JkZXItY29sb3IgMC4xNXMgZWFzZSxib3gtc2hhZG93IDAuMTVzIGVhc2V9LnRvb2xiYXIgLnNlYXJjaC13cmFwcGVyOmhvdmVye2JvcmRlci1jb2xvcjp2YXIoLS1iYXNlMDMpfS50b29sYmFyIC5zZWFyY2gtd3JhcHBlcjpmb2N1cy13aXRoaW57Ym9yZGVyLWNvbG9yOnZhcigtLWplLWZnKTtib3gtc2hhZG93OjAgMCAwIDJweCByZ2JhKDEwMiwxMjYsMjM0LDAuMTIpO2JveC1zaGFkb3c6MCAwIDAgMnB4IGNvbG9yLW1peChpbiBzcmdiLHZhcigtLWplLWZnKSAyMCUsdHJhbnNwYXJlbnQpfS50b29sYmFyIC5zZWFyY2gtaW5wdXR7Ym9yZGVyOm5vbmU7YmFja2dyb3VuZDp0cmFuc3BhcmVudDtvdXRsaW5lOm5vbmU7ZmxleDoxO2ZvbnQtc2l6ZToxM3B4O2NvbG9yOnZhcigtLWplLWZnKTttaW4td2lkdGg6MH0udG9vbGJhciAuc2VhcmNoLWlucHV0OjpwbGFjZWhvbGRlcntjb2xvcjpyZ2JhKDEyNywxMjcsMTI3LDAuNik7Y29sb3I6Y29sb3ItbWl4KGluIHNyZ2IsdmFyKC0tamUtZmcpIDU1JSx0cmFuc3BhcmVudCk7b3BhY2l0eTowLjd9LnRvb2xiYXIgLnNlYXJjaC1jb3VudHtmb250LXNpemU6MTFweDtjb2xvcjpyZ2JhKDEyNywxMjcsMTI3LDAuNik7Y29sb3I6Y29sb3ItbWl4KGluIHNyZ2IsdmFyKC0tamUtZmcpIDYyJSx0cmFuc3BhcmVudCk7d2hpdGUtc3BhY2U6bm93cmFwO21pbi13aWR0aDo0MnB4O3RleHQtYWxpZ246cmlnaHR9LnRvb2xiYXIgLnNlYXJjaC1idXR0b257ZGlzcGxheTppbmxpbmUtZmxleDthbGlnbi1pdGVtczpjZW50ZXI7anVzdGlmeS1jb250ZW50OmNlbnRlcjt3aWR0aDoyMnB4O2hlaWdodDoyMnB4O3BhZGRpbmc6MDtib3JkZXI6bm9uZTtib3JkZXItcmFkaXVzOjRweDtiYWNrZ3JvdW5kOnRyYW5zcGFyZW50O2NvbG9yOnZhcigtLWplLWZnKTtmb250OmluaGVyaXQ7Zm9udC1zaXplOjE1cHg7bGluZS1oZWlnaHQ6MTtjdXJzb3I6cG9pbnRlcn0udG9vbGJhciAuc2VhcmNoLWJ1dHRvbjpob3Zlcjpub3QoOmRpc2FibGVkKXtiYWNrZ3JvdW5kLWNvbG9yOnJnYmEoMTI3LDEyNywxMjcsMC4xNCk7YmFja2dyb3VuZC1jb2xvcjpjb2xvci1taXgoaW4gc3JnYix2YXIoLS1qZS1mZykgMTQlLHRyYW5zcGFyZW50KX0udG9vbGJhciAuc2VhcmNoLWJ1dHRvbjpmb2N1cy12aXNpYmxle291dGxpbmU6MnB4IHNvbGlkIHZhcigtLWplLWZnKTtvdXRsaW5lLW9mZnNldDoxcHh9LnRvb2xiYXIgLnNlYXJjaC1idXR0b246ZGlzYWJsZWR7b3BhY2l0eTowLjM1O2N1cnNvcjpkZWZhdWx0fS50b29sYmFyIC5zZWFyY2gtZmlsdGVyLXRvZ2dsZS5hY3RpdmV7YmFja2dyb3VuZC1jb2xvcjpyZ2JhKDEyNywxMjcsMTI3LDAuMTQpO2JhY2tncm91bmQtY29sb3I6Y29sb3ItbWl4KGluIHNyZ2IsdmFyKC0tamUtZmcpIDE0JSx0cmFuc3BhcmVudCl9LnRvb2xiYXIgLmZpbHRlci5pY29ue3dpZHRoOjEycHg7aGVpZ2h0OjEwcHg7YmFja2dyb3VuZC1jb2xvcjpjdXJyZW50Q29sb3I7Y2xpcC1wYXRoOnBvbHlnb24oMCAwLDEwMCUgMCw2MCUgNDUlLDYwJSAxMDAlLDQwJSAxMDAlLDQwJSA0NSUpfS5tYXRjaHtiYWNrZ3JvdW5kLWNvbG9yOnJnYmEoMTgwLDE2MCwwLDAuMyk7YmFja2dyb3VuZC1jb2xvcjpjb2xvci1taXgoaW4gc3JnYix2YXIoLS1iYXNlMEEpIDMwJSx0cmFuc3BhcmVudCk7Ym9yZGVyLXJhZGl1czoycHg7Zm9udC13ZWlnaHQ6Ym9sZDtjb2xvcjppbmhlcml0fS5tYXRjaC5jdXJyZW50LW1hdGNoe2JhY2tncm91bmQtY29sb3I6cmdiYSgxODAsMTYwLDAsMC41NSk7YmFja2dyb3VuZC1jb2xvcjpjb2xvci1taXgoaW4gc3JnYix2YXIoLS1iYXNlMEEpIDU1JSx0cmFuc3BhcmVudCk7Y29sb3I6aW5oZXJpdDtvdXRsaW5lOjFweCBzb2xpZCB2YXIoLS1qZS1mZyk7b3V0bGluZS1vZmZzZXQ6MXB4fS5kYXRhLXJvd3twYWRkaW5nOjNweCAwfS5kYXRhLXJvdz4uY2hpbGRyZW57ZGlzcGxheTpub25lO21hcmdpbi1sZWZ0OmNhbGModmFyKC0tdHJlZS1zdGVwLDE2cHgpIC8gMik7cGFkZGluZy1sZWZ0OmNhbGModmFyKC0tdHJlZS1zdGVwLDE2cHgpIC8gMiAtIDFweCk7Ym9yZGVyLWxlZnQ6MXB4IHNvbGlkIHZhcigtLWJhc2UwMik7Ym9yZGVyLWxlZnQtY29sb3I6Y29sb3ItbWl4KGluIHNyZ2IsdmFyKC0tYmFzZTAyKSA3MiUsdHJhbnNwYXJlbnQpfS5kYXRhLXJvdy5leHBhbmRlZD4uY2hpbGRyZW57ZGlzcGxheTpibG9ja30uY29udGFpbmVyLmhpZGUtaW5kZW50LWd1aWRlcyAuZGF0YS1yb3c+LmNoaWxkcmVue2JvcmRlci1sZWZ0LWNvbG9yOnRyYW5zcGFyZW50fS5jb250YWluZXIuc2VhcmNoLWZpbHRlciAuZGF0YS1yb3cuc2VhcmNoLWhpZGRlbntkaXNwbGF5Om5vbmV9LmRhdGEtcm93IC5rZXktdmFsdWUtd3JhcHBlcntkaXNwbGF5OmZsZXg7YWxpZ24taXRlbXM6dmFyKC0tanNvbi12aWV3ZXItcm93LWFsaWduLGZsZXgtc3RhcnQpfS5kYXRhLXJvdyAuZXhwYW5kLXdyYXBwZXIsLmRhdGEtcm93IC5leHBhbmQtc3BhY2Vye2Rpc3BsYXk6aW5saW5lLWZsZXg7ZmxleDowIDAgdmFyKC0tdHJlZS1zdGVwLDE2cHgpO2FsaWduLWl0ZW1zOmNlbnRlcjtqdXN0aWZ5LWNvbnRlbnQ6Y2VudGVyO3dpZHRoOnZhcigtLXRyZWUtc3RlcCwxNnB4KTtoZWlnaHQ6MS41ZW07aGVpZ2h0OjFsaDttYXJnaW46MDtwYWRkaW5nOjB9LmRhdGEtcm93IC5leHBhbmQtd3JhcHBlcntib3JkZXItcmFkaXVzOjRweDtjdXJzb3I6cG9pbnRlcjt0cmFuc2l0aW9uOmJhY2tncm91bmQtY29sb3IgMC4xNXMgZWFzZX0uZGF0YS1yb3cgLmV4cGFuZC13cmFwcGVyOmhvdmVye2JhY2tncm91bmQtY29sb3I6dmFyKC0tYmFzZTAyKX0uZGF0YS1yb3cgLmtleXtjb2xvcjp2YXIoLS1qZS1mZyl9LmRhdGEtcm93IC5rZXkubnVtYmVye2NvbG9yOnZhcigtLWplLWZnKX0uZGF0YS1yb3cgLmNvbG9ue2NvbG9yOnZhcigtLWplLWZnKTttYXJnaW46MCA1cHggMCAwfS5jbGlja2FibGV7Y3Vyc29yOnBvaW50ZXJ9LmRhdGEtcm93IC5vcGVuaW5nLXBhcmVudGhlc2lzLC5kYXRhLXJvdyAuY2xvc2luZy1wYXJlbnRoZXNpc3tjb2xvcjpyZ2JhKDEyNywxMjcsMTI3LDAuNTUpO2NvbG9yOmNvbG9yLW1peChpbiBzcmdiLHZhcigtLWplLWZnKSA1NSUsdHJhbnNwYXJlbnQpfS5kYXRhLXJvdyAuZWxsaXBzaXN7Y29sb3I6dmFyKC0tYmFzZTA5KX0uZGF0YS1yb3cuZXhwYW5kZWQ+LmtleS12YWx1ZS13cmFwcGVyIC5jbG9zaW5nLXBhcmVudGhlc2lzLC5kYXRhLXJvdy5leHBhbmRlZD4ua2V5LXZhbHVlLXdyYXBwZXIgLmVsbGlwc2lze2Rpc3BsYXk6bm9uZX0uZGF0YS1yb3c+LmNsb3NpbmctcGFyZW50aGVzaXN7ZGlzcGxheTpub25lO21hcmdpbi1sZWZ0OnZhcigtLXRyZWUtc3RlcCwxNnB4KX0uZGF0YS1yb3cuZXhwYW5kZWQ+LmNsb3NpbmctcGFyZW50aGVzaXN7ZGlzcGxheTppbmxpbmUtYmxvY2t9LmRhdGEtcm93IC5pdGVtcy1zaXple21hcmdpbi1sZWZ0OjEwcHg7Y29sb3I6cmdiYSgxMjcsMTI3LDEyNywwLjYpO2NvbG9yOmNvbG9yLW1peChpbiBzcmdiLHZhcigtLWplLWZnKSA2MiUsdHJhbnNwYXJlbnQpO2ZvbnQtc3R5bGU6aXRhbGljO2Rpc3BsYXk6bm9uZX0uc2hvdy1zaXplIC5kYXRhLXJvdyAuaXRlbXMtc2l6ZXtkaXNwbGF5OmlubGluZS1ibG9ja30uZGF0YS1yb3cgLnZhbHVlLmJvb2wsLmRhdGEtcm93IC52YWx1ZS5ib29sZWFue2NvbG9yOnZhcigtLWJhc2UwRSl9LmRhdGEtcm93IC52YWx1ZS5mdW5jdGlvbntjb2xvcjp2YXIoLS1iYXNlMEQpfS5kYXRhLXJvdyAudmFsdWUuaW50LC5kYXRhLXJvdyAudmFsdWUuaW50ZWdlcntjb2xvcjp2YXIoLS1iYXNlMEYpfS5kYXRhLXJvdyAudmFsdWUuZmxvYXR7Y29sb3I6dmFyKC0tYmFzZTBCKX0uZGF0YS1yb3cgLnZhbHVlLnN0cmluZ3tjb2xvcjp2YXIoLS1iYXNlMDkpfS5kYXRhLXJvdyAudmFsdWUuc3RyaW5nIC5jb250ZW50e292ZXJmbG93LXdyYXA6YnJlYWstd29yZH0uZGF0YS1yb3cgLnZhbHVlLnN0cmluZyAuY29udGVudDo6YmVmb3Jle2NvbnRlbnQ6b3Blbi1xdW90ZX0uZGF0YS1yb3cgLnZhbHVlLnN0cmluZyAuY29udGVudDo6YWZ0ZXJ7Y29udGVudDpjbG9zZS1xdW90ZX0uZGF0YS1yb3cgLnZhbHVlLnJlZ2V4cHtjb2xvcjp2YXIoLS1iYXNlMEEpfS5kYXRhLXJvdyAudmFsdWUubmFue2NvbG9yOnZhcigtLWJhc2UwOCl9LmRhdGEtcm93IC52YWx1ZS5udWxse2NvbG9yOnZhcigtLWJhc2UwQSl9LmRhdGEtcm93IC52YWx1ZS51bmRlZmluZWR7Y29sb3I6dmFyKC0tamUtZmcpfS5kYXRhLXJvdyAudmFsdWUuZGF0ZXtjb2xvcjp2YXIoLS1iYXNlMEQpfS5kYXRhLXJvdyAudmFsdWUubmFuLC5kYXRhLXJvdyAudmFsdWUubnVsbCwuZGF0YS1yb3cgLnZhbHVlLnVuZGVmaW5lZHtib3JkZXItcmFkaXVzOjNweDtiYWNrZ3JvdW5kLWNvbG9yOnZhcigtLWJhc2UwMik7cGFkZGluZzoxcHggMnB4fS5kYXRhLXJvdyAudmFsdWUgLnR5cGV7Zm9udC1zaXplOnNtYWxsZXI7bWFyZ2luLXJpZ2h0OjRweDtvcGFjaXR5OjAuODtkaXNwbGF5Om5vbmV9LmRhdGEtcm93IC52YWx1ZSAudmFsdWUtZGF0YXtvdmVyZmxvdy13cmFwOnZhcigtLWpzb24tdmlld2VyLXdvcmQtYnJlYWssYW55d2hlcmUpO3dvcmQtYnJlYWs6bm9ybWFsO2N1cnNvcjp0ZXh0fS5yZWFkb25seSAuZGF0YS1yb3cgLnZhbHVlIC52YWx1ZS1kYXRhe2N1cnNvcjpkZWZhdWx0fS5zaG93LWxpbmUtYnJlYWtzIC5kYXRhLXJvdyAudmFsdWUuc3RyaW5nIC52YWx1ZS1kYXRhe3doaXRlLXNwYWNlOnByZS13cmFwfS5zaG93LWRhdGEtdHlwZXMgLmRhdGEtcm93IC52YWx1ZSAudHlwZXtkaXNwbGF5OmlubGluZS1ibG9ja30uZGF0YS1yb3cgLmljb24td3JhcHBlciwuZGF0YS1yb3cgLmNvcHktaWNvbi13cmFwcGVye2Rpc3BsYXk6aW5saW5lLWZsZXg7YWxpZ24taXRlbXM6Y2VudGVyO2p1c3RpZnktY29udGVudDpjZW50ZXI7Y3Vyc29yOnBvaW50ZXI7cGFkZGluZzo2cHg7bWFyZ2luOi02cHg7bWFyZ2luLXJpZ2h0OjA7Ym9yZGVyLXJhZGl1czo0cHg7dHJhbnNpdGlvbjpiYWNrZ3JvdW5kLWNvbG9yIDAuMTVzIGVhc2V9LmRhdGEtcm93IC5pY29uLXdyYXBwZXI6aG92ZXJ7YmFja2dyb3VuZC1jb2xvcjp2YXIoLS1iYXNlMDIpfS5pY29ue2Rpc3BsYXk6YmxvY2s7cG9zaXRpb246cmVsYXRpdmV9Lmljb246YmVmb3JlLC5pY29uOmFmdGVye2NvbnRlbnQ6XCJcIjtwb3NpdGlvbjphYnNvbHV0ZTtkaXNwbGF5OmJsb2NrfS5leHBhbmQuaWNvbnttYXJnaW46MH0uZXhwYW5kLWljb24tYXJyb3cgLmV4cGFuZC5pY29ue3dpZHRoOjA7aGVpZ2h0OjA7Ym9yZGVyLWxlZnQ6c29saWQgNnB4IGN1cnJlbnRDb2xvcjtib3JkZXItdG9wOnNvbGlkIDZweCB0cmFuc3BhcmVudDtib3JkZXItYm90dG9tOnNvbGlkIDZweCB0cmFuc3BhcmVudH0uZXhwYW5kLWljb24tYXJyb3cgLmV4cGFuZGVkPi5rZXktdmFsdWUtd3JhcHBlciAuZXhwYW5kLmljb24sLmV4cGFuZC1pY29uLWFycm93IC5leHBhbmRlZC5pY29uLmV4cGFuZHt0cmFuc2Zvcm06cm90YXRlKDkwZGVnKTtib3JkZXItbGVmdC1jb2xvcjpjdXJyZW50Q29sb3J9LmV4cGFuZC1pY29uLXNxdWFyZSAuZXhwYW5kLmljb24sLmV4cGFuZC1pY29uLWNpcmNsZSAuZXhwYW5kLmljb257ZGlzcGxheTpibG9jazt3aWR0aDo5cHg7aGVpZ2h0OjlweDtib3JkZXItcmFkaXVzOjJweDtib3JkZXI6c29saWQgMXB4IGN1cnJlbnRDb2xvcn0uZXhwYW5kLWljb24tY2lyY2xlIC5leHBhbmQuaWNvbntib3JkZXItcmFkaXVzOjUwJX0uZXhwYW5kLWljb24tc3F1YXJlIC5leHBhbmQuaWNvbjpiZWZvcmUsLmV4cGFuZC1pY29uLWNpcmNsZSAuZXhwYW5kLmljb246YmVmb3JlLC5leHBhbmQtaWNvbi1zcXVhcmUgLmV4cGFuZC5pY29uOmFmdGVyLC5leHBhbmQtaWNvbi1jaXJjbGUgLmV4cGFuZC5pY29uOmFmdGVye3dpZHRoOjVweDtoZWlnaHQ6MXB4O2JhY2tncm91bmQtY29sb3I6Y3VycmVudENvbG9yO2xlZnQ6MnB4O3RvcDo0cHh9LmV4cGFuZC1pY29uLXNxdWFyZSAuZXhwYW5kLmljb246YWZ0ZXIsLmV4cGFuZC1pY29uLWNpcmNsZSAuZXhwYW5kLmljb246YWZ0ZXJ7dHJhbnNmb3JtOnJvdGF0ZSg5MGRlZyl9LmV4cGFuZC1pY29uLXNxdWFyZSAuZXhwYW5kZWQ+LmtleS12YWx1ZS13cmFwcGVyIC5leHBhbmQuaWNvbjphZnRlciwuZXhwYW5kLWljb24tY2lyY2xlIC5leHBhbmRlZD4ua2V5LXZhbHVlLXdyYXBwZXIgLmV4cGFuZC5pY29uOmFmdGVyLC5leHBhbmQtaWNvbi1zcXVhcmUgLmV4cGFuZC5pY29uLmV4cGFuZGVkOmFmdGVyLC5leHBhbmQtaWNvbi1jaXJjbGUgLmV4cGFuZC5pY29uLmV4cGFuZGVkOmFmdGVye2Rpc3BsYXk6bm9uZX0uZXhwYW5kLWljb24tc3F1YXJlIC5leHBhbmRlZD4ua2V5LXZhbHVlLXdyYXBwZXIgLmV4cGFuZC5pY29uLC5leHBhbmQtaWNvbi1jaXJjbGUgLmV4cGFuZGVkPi5rZXktdmFsdWUtd3JhcHBlciAuZXhwYW5kLmljb24sLmV4cGFuZC1pY29uLXNxdWFyZSAuZXhwYW5kLmljb24uZXhwYW5kZWQsLmV4cGFuZC1pY29uLWNpcmNsZSAuZXhwYW5kZWQuZXhwYW5kLmljb257Ym9yZGVyLWNvbG9yOmN1cnJlbnRDb2xvcn0uZXhwYW5kLWljb24tc3F1YXJlIC5leHBhbmRlZD4ua2V5LXZhbHVlLXdyYXBwZXIgLmV4cGFuZC5pY29uOmJlZm9yZSwuZXhwYW5kLWljb24tY2lyY2xlIC5leHBhbmRlZD4ua2V5LXZhbHVlLXdyYXBwZXIgLmV4cGFuZC5pY29uOmJlZm9yZSwuZXhwYW5kLWljb24tc3F1YXJlIC5leHBhbmRlZC5leHBhbmQuaWNvbjpiZWZvcmUsLmV4cGFuZC1pY29uLWNpcmNsZSAuZXhwYW5kZWQuZXhwYW5kLmljb246YmVmb3Jle2JhY2tncm91bmQtY29sb3I6Y3VycmVudENvbG9yfS5kYXRhLXJvdyAua2V5LXZhbHVlLXdyYXBwZXI+Lmljb24td3JhcHBlcjpsYXN0LWNoaWxke21hcmdpbi1sZWZ0OjJweH0ubGluay1pY29uLXdyYXBwZXJ7ZGlzcGxheTpub25lO3RleHQtZGVjb3JhdGlvbjpub25lfS5zaG93LWxpbmsgLmxpbmstaWNvbi13cmFwcGVye2Rpc3BsYXk6aW5saW5lLWZsZXh9LnNob3ctbGluayAubGluay5pY29ue2Rpc3BsYXk6aW5saW5lLWJsb2NrO3Zpc2liaWxpdHk6aGlkZGVufS5zaG93LWxpbmsgLmtleS12YWx1ZS13cmFwcGVyOmhvdmVyIC5pY29uLmxpbmssLnNob3ctbGluayAua2V5LXZhbHVlLXdyYXBwZXI6Zm9jdXMtd2l0aGluIC5pY29uLmxpbmssLnNob3ctbGluayAuZGF0YS1yb3cuc2VsZWN0ZWQ+LmtleS12YWx1ZS13cmFwcGVyIC5pY29uLmxpbmt7dmlzaWJpbGl0eTp2aXNpYmxlfS5saW5rLmljb257ZGlzcGxheTpub25lO2ZvbnQtc2l6ZToxMnB4O2xpbmUtaGVpZ2h0OjE7Y29sb3I6Y3VycmVudENvbG9yfS5wbHVzLmljb257d2lkdGg6MTFweDtoZWlnaHQ6MXB4O2JhY2tncm91bmQtY29sb3I6Y3VycmVudENvbG9yfS5wbHVzLmljb246YWZ0ZXJ7Y29udGVudDpcIlwiO3dpZHRoOjExcHg7aGVpZ2h0OjFweDtiYWNrZ3JvdW5kLWNvbG9yOmN1cnJlbnRDb2xvcjstd2Via2l0LXRyYW5zZm9ybTpyb3RhdGUoOTBkZWcpO3RyYW5zZm9ybTpyb3RhdGUoOTBkZWcpfS5taW51cy5pY29ue3dpZHRoOjExcHg7aGVpZ2h0OjFweDtiYWNrZ3JvdW5kLWNvbG9yOmN1cnJlbnRDb2xvcn0uaW5kZW50Lmljb257Y29sb3I6Y3VycmVudENvbG9yO3dpZHRoOjE3cHg7aGVpZ2h0OjhweDtib3JkZXItdG9wOnNvbGlkIDFweCBjdXJyZW50Q29sb3I7Ym9yZGVyLWJvdHRvbTpzb2xpZCAxcHggY3VycmVudENvbG9yfS5pbmRlbnQuaWNvbjpiZWZvcmV7Y29udGVudDpcIlwiO3Bvc2l0aW9uOmFic29sdXRlO3RvcDoycHg7cmlnaHQ6MDt3aWR0aDoxMXB4O2hlaWdodDoycHg7Ym9yZGVyLXRvcDpzb2xpZCAxcHggY3VycmVudENvbG9yO2JvcmRlci1ib3R0b206c29saWQgMXB4IGN1cnJlbnRDb2xvcn0uaW5kZW50Lmljb246YWZ0ZXJ7Y29udGVudDpcIlwiO3Bvc2l0aW9uOmFic29sdXRlO3RvcDoxcHg7d2lkdGg6MDtoZWlnaHQ6MDtib3JkZXItdG9wOnNvbGlkIDNweCB0cmFuc3BhcmVudDtib3JkZXItYm90dG9tOnNvbGlkIDNweCB0cmFuc3BhcmVudDtib3JkZXItbGVmdDpzb2xpZCAzcHggY3VycmVudENvbG9yO2JvcmRlci1yaWdodDpzb2xpZCAzcHggdHJhbnNwYXJlbnR9Lm91dGRlbnQuaWNvbntjb2xvcjpjdXJyZW50Q29sb3I7bWFyZ2luLWxlZnQ6MnB4O3dpZHRoOjE3cHg7aGVpZ2h0OjhweDtib3JkZXItdG9wOnNvbGlkIDFweCBjdXJyZW50Q29sb3I7Ym9yZGVyLWJvdHRvbTpzb2xpZCAxcHggY3VycmVudENvbG9yfS5vdXRkZW50Lmljb246YmVmb3Jle2NvbnRlbnQ6XCJcIjt0b3A6MnB4O3JpZ2h0OjA7d2lkdGg6MTFweDtoZWlnaHQ6MnB4O2JvcmRlci10b3A6c29saWQgMXB4IGN1cnJlbnRDb2xvcjtib3JkZXItYm90dG9tOnNvbGlkIDFweCBjdXJyZW50Q29sb3J9Lm91dGRlbnQuaWNvbjphZnRlcntjb250ZW50OlwiXCI7dG9wOjFweDtsZWZ0Oi0zcHg7d2lkdGg6MDtoZWlnaHQ6MDtib3JkZXItdG9wOnNvbGlkIDNweCB0cmFuc3BhcmVudDtib3JkZXItYm90dG9tOnNvbGlkIDNweCB0cmFuc3BhcmVudDtib3JkZXItbGVmdDpzb2xpZCAzcHggdHJhbnNwYXJlbnQ7Ym9yZGVyLXJpZ2h0OnNvbGlkIDNweCBjdXJyZW50Q29sb3J9LnJlZnJlc2guaWNvbntjb2xvcjpjdXJyZW50Q29sb3I7d2lkdGg6MTBweDtoZWlnaHQ6MTBweDtib3JkZXItcmFkaXVzOjUwJTtib3JkZXItdG9wOnNvbGlkIDFweCBjdXJyZW50Q29sb3I7Ym9yZGVyLWJvdHRvbTpzb2xpZCAxcHggY3VycmVudENvbG9yO2JvcmRlci1sZWZ0OnNvbGlkIDFweCB0cmFuc3BhcmVudDtib3JkZXItcmlnaHQ6c29saWQgMXB4IGN1cnJlbnRDb2xvcn0ucmVmcmVzaC5pY29uOmJlZm9yZXtjb250ZW50OlwiXCI7bGVmdDoxcHg7dG9wOjhweDt3aWR0aDozcHg7aGVpZ2h0OjNweDtib3JkZXItdG9wOnNvbGlkIDFweCBjdXJyZW50Q29sb3I7Ym9yZGVyLWxlZnQ6c29saWQgMXB4IGN1cnJlbnRDb2xvcjstd2Via2l0LXRyYW5zZm9ybTpyb3RhdGUoLTIyLjVkZWcpO3RyYW5zZm9ybTpyb3RhdGUoLTIyLjVkZWcpfS5pbmZvLmljb257d2lkdGg6MTJweDtoZWlnaHQ6MTFweDtib3JkZXI6c29saWQgMXB4IGN1cnJlbnRDb2xvcjtib3JkZXItcmFkaXVzOjJweH0uaW5mby5pY29uOjpiZWZvcmV7dG9wOjVweDtsZWZ0OjVweDt3aWR0aDoycHg7aGVpZ2h0OjVweDtiYWNrZ3JvdW5kLWNvbG9yOmN1cnJlbnRDb2xvcn0uaW5mby5pY29uOjphZnRlcnt0b3A6MnB4O2xlZnQ6NXB4O3dpZHRoOjJweDtoZWlnaHQ6MnB4O2JhY2tncm91bmQtY29sb3I6Y3VycmVudENvbG9yfS5pbmZvLmljb24uYWN0aXZle2JhY2tncm91bmQtY29sb3I6Y3VycmVudENvbG9yfS5pbmZvLmljb24uYWN0aXZlOjpiZWZvcmUsLmluZm8uaWNvbi5hY3RpdmU6OmFmdGVye2JhY2tncm91bmQtY29sb3I6dmFyKC0tYmFzZTAwKX0uc2VhcmNoLmljb257Y29sb3I6Y3VycmVudENvbG9yO3dpZHRoOjExcHg7aGVpZ2h0OjExcHg7Ym9yZGVyOnNvbGlkIDFweCBjdXJyZW50Q29sb3I7Ym9yZGVyLXJhZGl1czoxMDAlOy13ZWJraXQtdHJhbnNmb3JtOnJvdGF0ZSgtNDVkZWcpO3RyYW5zZm9ybTpyb3RhdGUoLTQ1ZGVnKX0uc2VhcmNoLmljb246YmVmb3Jle2NvbnRlbnQ6XCJcIjt0b3A6MTFweDtsZWZ0OjVweDtoZWlnaHQ6NnB4O3dpZHRoOjFweDtiYWNrZ3JvdW5kLWNvbG9yOmN1cnJlbnRDb2xvcn0ucGF0aC10b29sdGlwe3Bvc2l0aW9uOmZpeGVkO2JhY2tncm91bmQ6bGluZWFyLWdyYWRpZW50KDEzNWRlZyxyZ2JhKDAsMCwwLDAuOTUpIDAlLHJnYmEoMzAsMzAsMzAsMC45NSkgMTAwJSk7Y29sb3I6I2ZmZmZmZjtwYWRkaW5nOjZweCAxMnB4O2JvcmRlci1yYWRpdXM6NnB4O2ZvbnQtc2l6ZToxMnB4O2ZvbnQtZmFtaWx5OlwiU0YgTW9ub1wiLFwiTW9uYWNvXCIsXCJDb25zb2xhc1wiLG1vbm9zcGFjZTtmb250LXdlaWdodDo1MDA7d2hpdGUtc3BhY2U6bm93cmFwO3BvaW50ZXItZXZlbnRzOm5vbmU7ei1pbmRleDoxMDAwMDtvcGFjaXR5OjA7dHJhbnNmb3JtOnRyYW5zbGF0ZVkoNHB4KTt0cmFuc2l0aW9uOm9wYWNpdHkgMC4ycyBjdWJpYy1iZXppZXIoMC40LDAsMC4yLDEpLHRyYW5zZm9ybSAwLjJzIGN1YmljLWJlemllcigwLjQsMCwwLjIsMSk7Ym94LXNoYWRvdzowIDRweCAxMnB4IHJnYmEoMCwwLDAsMC40KSwwIDAgMCAxcHggcmdiYSgyNTUsMjU1LDI1NSwwLjEpO2JhY2tkcm9wLWZpbHRlcjpibHVyKDhweCk7bGV0dGVyLXNwYWNpbmc6MC4zcHh9LnBhdGgtdG9vbHRpcC52aXNpYmxle29wYWNpdHk6MTt0cmFuc2Zvcm06dHJhbnNsYXRlWSgwKX0ucGF0aC10b29sdGlwOjpiZWZvcmV7Y29udGVudDpcIlwiO3Bvc2l0aW9uOmFic29sdXRlO2JvdHRvbTotNXB4O2xlZnQ6NTAlO3RyYW5zZm9ybTp0cmFuc2xhdGVYKC01MCUpO3dpZHRoOjA7aGVpZ2h0OjA7Ym9yZGVyLWxlZnQ6NnB4IHNvbGlkIHRyYW5zcGFyZW50O2JvcmRlci1yaWdodDo2cHggc29saWQgdHJhbnNwYXJlbnQ7Ym9yZGVyLXRvcDo1cHggc29saWQgcmdiYSgwLDAsMCwwLjk1KTtmaWx0ZXI6ZHJvcC1zaGFkb3coMCAycHggMnB4IHJnYmEoMCwwLDAsMC4yKSl9LmNsb3NpbmctcGFyZW50aGVzaXN7cG9zaXRpb246cmVsYXRpdmU7Y3Vyc29yOmhlbHA7dHJhbnNpdGlvbjpvcGFjaXR5IDAuMTVzIGVhc2V9LmNsb3NpbmctcGFyZW50aGVzaXM6aG92ZXJ7b3BhY2l0eTowLjd9LmNvbnRhaW5lcnstLWluZGVudC1zdGVwOjEwcHg7LS10cmVlLXN0ZXA6bWF4KDE2cHgsY2FsYyh2YXIoLS1pbmRlbnQtc3RlcCkgKyA2cHgpKX0uZWRpdG9yLWNvbnRlbnR7b3V0bGluZTpub25lfS5kYXRhLXJvd3twb3NpdGlvbjpyZWxhdGl2ZX0uZGF0YS1yb3c+LmtleS12YWx1ZS13cmFwcGVye3BhZGRpbmctcmlnaHQ6NTJweH0uZGF0YS1yb3cuaGFzLWNoaWxkcmVuPi5rZXktdmFsdWUtd3JhcHBlcntwYWRkaW5nLXJpZ2h0Ojc2cHh9LmNvbnRhaW5lcjpub3QoLnNob3ctY29weSkgLmRhdGEtcm93Pi5rZXktdmFsdWUtd3JhcHBlcntwYWRkaW5nLXJpZ2h0OjMwcHh9LmNvbnRhaW5lcjpub3QoLnNob3ctY29weSkgLmRhdGEtcm93Lmhhcy1jaGlsZHJlbj4ua2V5LXZhbHVlLXdyYXBwZXJ7cGFkZGluZy1yaWdodDo1NHB4fS5jb250YWluZXIucmVhZG9ubHkgLmRhdGEtcm93Pi5rZXktdmFsdWUtd3JhcHBlcntwYWRkaW5nLXJpZ2h0OjI2cHh9LmNvbnRhaW5lci5yZWFkb25seSAuZGF0YS1yb3cuaGFzLWNoaWxkcmVuPi5rZXktdmFsdWUtd3JhcHBlcntwYWRkaW5nLXJpZ2h0OjI2cHh9LmNvbnRhaW5lci5yZWFkb25seTpub3QoLnNob3ctY29weSkgLmRhdGEtcm93Pi5rZXktdmFsdWUtd3JhcHBlcntwYWRkaW5nLXJpZ2h0OjB9LmRhdGEtcm93OmZvY3Vze291dGxpbmU6bm9uZX0uZGF0YS1yb3cgLmljb24td3JhcHBlcntjb2xvcjp2YXIoLS1qZS1mZyl9LmRhdGEtcm93LnNlbGVjdGVkPi5rZXktdmFsdWUtd3JhcHBlcntiYWNrZ3JvdW5kLWNvbG9yOnJnYmEoMTI3LDEyNywxMjcsMC4xOCk7YmFja2dyb3VuZC1jb2xvcjpjb2xvci1taXgoaW4gc3JnYix2YXIoLS1iYXNlMDIpIDcwJSx0cmFuc3BhcmVudCk7Ym9yZGVyLXJhZGl1czozcHh9LmRhdGEtcm93OmZvY3VzLXZpc2libGU+LmtleS12YWx1ZS13cmFwcGVye291dGxpbmU6MXB4IHNvbGlkIHZhcigtLWplLWZnKTtvdXRsaW5lLW9mZnNldDoxcHg7Ym9yZGVyLXJhZGl1czozcHh9LmRhdGEtcm93LmVkaXRpbmc+LmtleS12YWx1ZS13cmFwcGVye2JhY2tncm91bmQtY29sb3I6cmdiYSgxMjcsMTI3LDEyNywwLjEyKTtiYWNrZ3JvdW5kLWNvbG9yOmNvbG9yLW1peChpbiBzcmdiLHZhcigtLWJhc2UwMikgNDUlLHRyYW5zcGFyZW50KTtib3JkZXItcmFkaXVzOjNweH0uZGF0YS1yb3cuaW52YWxpZD4ua2V5LXZhbHVlLXdyYXBwZXJ7YmFja2dyb3VuZC1jb2xvcjpyZ2JhKDIwMCw2MCw2MCwwLjEyKTtiYWNrZ3JvdW5kLWNvbG9yOmNvbG9yLW1peChpbiBzcmdiLHZhcigtLWJhc2UwOCkgMTglLHRyYW5zcGFyZW50KX0uZW1wdHktc3RhdGV7Y29sb3I6cmdiYSgxMjcsMTI3LDEyNywwLjYpO2NvbG9yOmNvbG9yLW1peChpbiBzcmdiLHZhcigtLWplLWZnKSA2MiUsdHJhbnNwYXJlbnQpO2ZvbnQtc3R5bGU6aXRhbGljO3BhZGRpbmc6OHB4IDJweH0uZGF0YS1yb3cuZWRpdGluZyAudmFsdWV7ZmxleDoxIDEgYXV0bzttaW4td2lkdGg6MDttYXgtd2lkdGg6MTAwJX0uZGF0YS1yb3cuZWRpdGluZyAudmFsdWUgLnR5cGV7ZGlzcGxheTpub25lfS5lZGl0b3ItaW5wdXR7Zm9udDppbmhlcml0O2xldHRlci1zcGFjaW5nOmluaGVyaXQ7Y29sb3I6aW5oZXJpdDtiYWNrZ3JvdW5kLWNvbG9yOnZhcigtLWJhc2UwMCk7Ym9yZGVyOjA7Ym9yZGVyLXJhZGl1czozcHg7Ym94LXNoYWRvdzppbnNldCAwIDAgMCAxcHggcmdiYSgxMjcsMTI3LDEyNywwLjM1KTtib3gtc2hhZG93Omluc2V0IDAgMCAwIDFweCBjb2xvci1taXgoaW4gc3JnYix2YXIoLS1qZS1mZykgMzUlLHRyYW5zcGFyZW50KTtwYWRkaW5nOjAgMnB4O291dGxpbmU6bm9uZTthcHBlYXJhbmNlOm5vbmU7Ym94LXNpemluZzpib3JkZXItYm94O2hlaWdodDoxLjJlbTttaW4td2lkdGg6NGNoO21heC13aWR0aDoxMDAlO3ZlcnRpY2FsLWFsaWduOmJhc2VsaW5lfS5lZGl0b3ItaW5wdXQ6Zm9jdXN7Ym94LXNoYWRvdzppbnNldCAwIDAgMCAxcHggcmdiYSgxMjcsMTI3LDEyNywwLjUpLDAgMCAwIDJweCByZ2JhKDEwMCwxNDAsMjU1LDAuMjUpO2JveC1zaGFkb3c6aW5zZXQgMCAwIDAgMXB4IGNvbG9yLW1peChpbiBzcmdiLHZhcigtLWplLWZnKSA1MCUsdHJhbnNwYXJlbnQpLDAgMCAwIDJweCBjb2xvci1taXgoaW4gc3JnYix2YXIoLS1qZS1mZykgMjAlLHRyYW5zcGFyZW50KX10ZXh0YXJlYS5lZGl0b3ItaW5wdXR7ZGlzcGxheTppbmxpbmUtYmxvY2s7dmVydGljYWwtYWxpZ246dG9wO3Jlc2l6ZTpub25lO3doaXRlLXNwYWNlOnByZS13cmFwO292ZXJmbG93LXdyYXA6YW55d2hlcmU7d29yZC1icmVhazpicmVhay13b3JkO292ZXJmbG93LXg6aGlkZGVuO292ZXJmbG93LXk6aGlkZGVuO2hlaWdodDphdXRvO21pbi1oZWlnaHQ6MS4yZW07bGluZS1oZWlnaHQ6MS4yO3BhZGRpbmc6MCAycHh9LmVkaXRvci1pbnB1dC5rZXktaW5wdXR7Y29sb3I6dmFyKC0tamUtZmcpO2JveC1zaGFkb3c6aW5zZXQgMCAwIDAgMXB4IHJnYmEoMTI3LDEyNywxMjcsMC40NSk7Ym94LXNoYWRvdzppbnNldCAwIDAgMCAxcHggY29sb3ItbWl4KGluIHNyZ2IsdmFyKC0tamUtZmcpIDQ1JSx0cmFuc3BhcmVudCl9LmVkaXRvci1pbnB1dC5pbnZhbGlke2JveC1zaGFkb3c6aW5zZXQgMCAwIDAgMXB4IHZhcigtLWJhc2UwOCksMCAwIDAgMnB4IHJnYmEoMjAwLDYwLDYwLDAuMjUpO2JveC1zaGFkb3c6aW5zZXQgMCAwIDAgMXB4IHZhcigtLWJhc2UwOCksMCAwIDAgMnB4IGNvbG9yLW1peChpbiBzcmdiLHZhcigtLWJhc2UwOCkgMjUlLHRyYW5zcGFyZW50KX0uZWRpdC1lcnJvcntjb2xvcjp2YXIoLS1iYXNlMDgpO2ZvbnQtc2l6ZToxMXB4O21hcmdpbi1sZWZ0OjZweDtmb250LXN0eWxlOml0YWxpYzt3aGl0ZS1zcGFjZTpub3dyYXB9LnJvdy1hY3Rpb25ze3Bvc2l0aW9uOmFic29sdXRlO3RvcDowO3JpZ2h0OjI0cHg7ei1pbmRleDoyO2Rpc3BsYXk6aW5saW5lLWZsZXg7YWxpZ24taXRlbXM6Y2VudGVyO2dhcDoycHg7bWFyZ2luOjA7cGFkZGluZzowIDJweDtiYWNrZ3JvdW5kLWNvbG9yOnRyYW5zcGFyZW50O2JvcmRlci1yYWRpdXM6NHB4O29wYWNpdHk6MDt2aXNpYmlsaXR5OmhpZGRlbjtwb2ludGVyLWV2ZW50czpub25lO3RyYW5zaXRpb246b3BhY2l0eSAwLjFzIGVhc2V9LmRhdGEtcm93Pi5rZXktdmFsdWUtd3JhcHBlcj4uY29weS13cmFwcGVye3Bvc2l0aW9uOmFic29sdXRlO3RvcDowO3JpZ2h0OjA7ei1pbmRleDoyO3dpZHRoOjIycHg7aGVpZ2h0OjIycHg7ZGlzcGxheTpmbGV4O2FsaWduLWl0ZW1zOmNlbnRlcjtqdXN0aWZ5LWNvbnRlbnQ6Y2VudGVyO21hcmdpbjowO3BhZGRpbmc6MDtib3JkZXI6MDtiYWNrZ3JvdW5kLWNvbG9yOnRyYW5zcGFyZW50O2JvcmRlci1yYWRpdXM6NHB4O2NvbG9yOnZhcigtLWplLWZnKTtjdXJzb3I6cG9pbnRlcjtvcGFjaXR5OjA7dmlzaWJpbGl0eTpoaWRkZW47cG9pbnRlci1ldmVudHM6bm9uZTt0cmFuc2l0aW9uOm9wYWNpdHkgMC4xcyBlYXNlfS5jb250YWluZXI6bm90KC5zaG93LWNvcHkpIC5yb3ctYWN0aW9uc3tyaWdodDowfS5jb250YWluZXI6bm90KC5zaG93LWNvcHkpIC5kYXRhLXJvdz4ua2V5LXZhbHVlLXdyYXBwZXI+LmNvcHktd3JhcHBlcntkaXNwbGF5Om5vbmV9LmRhdGEtcm93Pi5rZXktdmFsdWUtd3JhcHBlcjpob3ZlciAucm93LWFjdGlvbnMsLmRhdGEtcm93LnNlbGVjdGVkPi5rZXktdmFsdWUtd3JhcHBlciAucm93LWFjdGlvbnMsLmRhdGEtcm93Pi5rZXktdmFsdWUtd3JhcHBlcjpmb2N1cy13aXRoaW4gLnJvdy1hY3Rpb25zLC5kYXRhLXJvdz4ua2V5LXZhbHVlLXdyYXBwZXI6aG92ZXI+LmNvcHktd3JhcHBlciwuZGF0YS1yb3cuc2VsZWN0ZWQ+LmtleS12YWx1ZS13cmFwcGVyPi5jb3B5LXdyYXBwZXIsLmRhdGEtcm93Pi5rZXktdmFsdWUtd3JhcHBlcjpmb2N1cy13aXRoaW4+LmNvcHktd3JhcHBlcntvcGFjaXR5OjE7dmlzaWJpbGl0eTp2aXNpYmxlO3BvaW50ZXItZXZlbnRzOmF1dG99LnJvdy1hY3Rpb25zIC5yb3ctYWN0aW9ue3dpZHRoOjIycHg7aGVpZ2h0OjIycHg7cGFkZGluZzowO21hcmdpbjowO2JhY2tncm91bmQ6dHJhbnNwYXJlbnQ7Ym9yZGVyOjFweCBzb2xpZCB0cmFuc3BhcmVudDtib3JkZXItcmFkaXVzOjRweDtjb2xvcjp2YXIoLS1qZS1mZyk7Zm9udC1zaXplOjE1cHg7bGluZS1oZWlnaHQ6MX0ucm93LWFjdGlvbnMgLnJvdy1hY3Rpb24gc3ZnLC5jb3B5LXdyYXBwZXIgc3Zne2Rpc3BsYXk6YmxvY2s7d2lkdGg6MTZweDtoZWlnaHQ6MTZweH0ucm93LWFjdGlvbnMgLnJvdy1hY3Rpb246aG92ZXJ7YmFja2dyb3VuZC1jb2xvcjp2YXIoLS1iYXNlMDIpO2JvcmRlci1jb2xvcjp2YXIoLS1iYXNlMDMpfS5kYXRhLXJvdz4ua2V5LXZhbHVlLXdyYXBwZXI+LmNvcHktd3JhcHBlcjpob3ZlcntiYWNrZ3JvdW5kLWNvbG9yOnZhcigtLWJhc2UwMil9LnJvdy1hY3Rpb25zIC5yb3ctYWN0aW9uOmZvY3VzLXZpc2libGUsLmNvcHktd3JhcHBlcjpmb2N1cy12aXNpYmxle291dGxpbmU6MnB4IHNvbGlkIHZhcigtLWplLWZnKTtvdXRsaW5lLW9mZnNldDoxcHh9LnJlYWRvbmx5IC5yb3ctYWN0aW9uc3tkaXNwbGF5Om5vbmUgIWltcG9ydGFudH0uZGF0YS1yb3cgLnZhbHVlIC50eXBle2N1cnNvcjpwb2ludGVyfS5kYXRhLXJvdyAudmFsdWUgLnR5cGU6aG92ZXJ7dGV4dC1kZWNvcmF0aW9uOnVuZGVybGluZX0ucmVhZG9ubHkgLmRhdGEtcm93IC52YWx1ZSAudHlwZXtjdXJzb3I6ZGVmYXVsdH0ucmVhZG9ubHkgLmRhdGEtcm93IC52YWx1ZSAudHlwZTpob3Zlcnt0ZXh0LWRlY29yYXRpb246bm9uZX0ucm93LW1lbnV7cG9zaXRpb246Zml4ZWQ7ei1pbmRleDoxMDAwMDttaW4td2lkdGg6MTY4cHg7cGFkZGluZzo2cHg7YmFja2dyb3VuZC1jb2xvcjp2YXIoLS1iYXNlMDApO2NvbG9yOnZhcigtLWplLWZnKTtib3JkZXI6MXB4IHNvbGlkIHZhcigtLWJhc2UwMik7Ym9yZGVyLXJhZGl1czo4cHg7Ym94LXNoYWRvdzowIDEwcHggMzBweCByZ2JhKDAsMCwwLDAuMzUpLDAgMCAwIDFweCByZ2JhKDI1NSwyNTUsMjU1LDAuMDQpO2ZvbnQtZmFtaWx5Om1vbm9zcGFjZTtmb250LXNpemU6MTNweDtsZXR0ZXItc3BhY2luZzowLjNweH0ucm93LW1lbnUtaXRlbXtkaXNwbGF5OmJsb2NrO3dpZHRoOjEwMCU7cGFkZGluZzo3cHggMTBweDtib3JkZXI6bm9uZTtib3JkZXItcmFkaXVzOjVweDtiYWNrZ3JvdW5kOnRyYW5zcGFyZW50O2NvbG9yOmluaGVyaXQ7Zm9udDppbmhlcml0O3RleHQtYWxpZ246bGVmdDtjdXJzb3I6cG9pbnRlcn0ucm93LW1lbnUtaXRlbTpob3Zlciwucm93LW1lbnUtaXRlbTpmb2N1cy12aXNpYmxle2JhY2tncm91bmQtY29sb3I6dmFyKC0tYmFzZTAyKTtvdXRsaW5lOm5vbmV9LnJvdy1tZW51LWl0ZW0uZGFuZ2Vye2NvbG9yOnZhcigtLWJhc2UwOCl9LnJvdy1tZW51LXNlcGFyYXRvcntoZWlnaHQ6MXB4O21hcmdpbjo2cHggNHB4O2JhY2tncm91bmQtY29sb3I6dmFyKC0tYmFzZTAyKX0ucm93LW1lbnUtbGFiZWx7cGFkZGluZzo3cHggMTBweCA0cHg7Y29sb3I6cmdiYSgxMjcsMTI3LDEyNywwLjYpO2NvbG9yOmNvbG9yLW1peChpbiBzcmdiLHZhcigtLWplLWZnKSA2MiUsdHJhbnNwYXJlbnQpO2ZvbnQtc2l6ZToxMXB4O3RleHQtdHJhbnNmb3JtOnVwcGVyY2FzZTtsZXR0ZXItc3BhY2luZzoxcHh9LnJvdy1tZW51LXR5cGVze2Rpc3BsYXk6ZmxleDtmbGV4LXdyYXA6d3JhcDtnYXA6NHB4O3BhZGRpbmc6MCA2cHggNHB4fS5yb3ctbWVudS10eXBle3BhZGRpbmc6NHB4IDdweDtib3JkZXI6MXB4IHNvbGlkIHZhcigtLWJhc2UwMik7Ym9yZGVyLXJhZGl1czo0cHg7YmFja2dyb3VuZDp2YXIoLS1iYXNlMDApO2NvbG9yOmluaGVyaXQ7Zm9udDppbmhlcml0O2ZvbnQtc2l6ZToxMnB4O2N1cnNvcjpwb2ludGVyfS5yb3ctbWVudS10eXBlOmhvdmVyLC5yb3ctbWVudS10eXBlOmZvY3VzLXZpc2libGV7Ym9yZGVyLWNvbG9yOnZhcigtLWplLWZnKTtvdXRsaW5lOm5vbmV9LnJvdy1tZW51LXR5cGUuYWN0aXZle2JvcmRlci1jb2xvcjp2YXIoLS1qZS1mZyk7Y29sb3I6dmFyKC0tamUtZmcpO2ZvbnQtd2VpZ2h0OmJvbGR9LmxvYWQtbW9yZXtwYWRkaW5nOjRweCAwIDJweH0ubG9hZC1tb3JlLWJ1dHRvbntwYWRkaW5nOjNweCA4cHg7Ym9yZGVyOjFweCBkYXNoZWQgdmFyKC0tYmFzZTAyKTtib3JkZXItcmFkaXVzOjRweDtiYWNrZ3JvdW5kOnRyYW5zcGFyZW50O2NvbG9yOnZhcigtLWplLWZnKTtmb250OmluaGVyaXQ7Zm9udC1zaXplOjEycHg7Y3Vyc29yOnBvaW50ZXJ9LmxvYWQtbW9yZS1idXR0b246aG92ZXJ7Ym9yZGVyLWNvbG9yOnZhcigtLWplLWZnKTtiYWNrZ3JvdW5kLWNvbG9yOnZhcigtLWJhc2UwMSl9LnRvb2xiYXIgLmljb24td3JhcHBlcjpkaXNhYmxlZHtvcGFjaXR5OjAuMzU7Y3Vyc29yOmRlZmF1bHR9XG4iLCAiaW1wb3J0IHR5cGUgeyBPcGVyYXRpb24gfSBmcm9tIFwiLi9tb2RlbC5qc1wiXG5cbmludGVyZmFjZSBIaXN0b3J5RW50cnkge1xuICBvcGVyYXRpb246IE9wZXJhdGlvblxuICBiZWZvcmU6IG51bWJlclxuICBhZnRlcjogbnVtYmVyXG59XG5cbi8qKlxuICogT3BlcmF0aW9uLWJhc2VkIHVuZG8vcmVkbyBzdGFjayB3aXRoIHN0YWJsZSBzdGF0ZSBpZGVudGlmaWVycy5cbiAqXG4gKiBgY3VycmVudFN0YXRlYCBjaGFuZ2VzIHdoZW5ldmVyIHRoZSBkb2N1bWVudCBzdGF0ZSBjaGFuZ2VzLiBJdCBpcyB1c2VkIGJ5XG4gKiB0aGUgZWRpdG9yIHRvIGRldGVybWluZSB3aGV0aGVyIHRoZSBjdXJyZW50IHN0YXRlIHN0aWxsIG1hdGNoZXMgdGhlIGxhc3RcbiAqIGNsZWFuL3NhdmVkIHN0YXRlLCBpbmNsdWRpbmcgdW5kbywgcmVkbyBhbmQgYnJhbmNoIGNoYW5nZXMuXG4gKi9cbmV4cG9ydCBjbGFzcyBIaXN0b3J5IHtcbiAgI3VuZG86IEhpc3RvcnlFbnRyeVtdID0gW11cbiAgI3JlZG86IEhpc3RvcnlFbnRyeVtdID0gW11cbiAgI2xpbWl0OiBudW1iZXJcbiAgI2N1cnJlbnQgPSAwXG4gICNuZXh0ID0gMFxuXG4gIGNvbnN0cnVjdG9yKGxpbWl0ID0gMjAwKSB7XG4gICAgdGhpcy4jbGltaXQgPSBNYXRoLm1heCgxLCBNYXRoLmZsb29yKGxpbWl0KSlcbiAgfVxuXG4gIGdldCBjYW5VbmRvKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLiN1bmRvLmxlbmd0aCA+IDBcbiAgfVxuXG4gIGdldCBjYW5SZWRvKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLiNyZWRvLmxlbmd0aCA+IDBcbiAgfVxuXG4gIGdldCBzaXplKCk6IG51bWJlciB7XG4gICAgcmV0dXJuIHRoaXMuI3VuZG8ubGVuZ3RoXG4gIH1cblxuICAvKiogSWRlbnRpZmllciBvZiB0aGUgY3VycmVudCBkb2N1bWVudCBzdGF0ZS4gKi9cbiAgZ2V0IGN1cnJlbnRTdGF0ZSgpOiBudW1iZXIge1xuICAgIHJldHVybiB0aGlzLiNjdXJyZW50XG4gIH1cblxuICBwdXNoKG9wZXJhdGlvbjogT3BlcmF0aW9uKTogdm9pZCB7XG4gICAgY29uc3QgZW50cnk6IEhpc3RvcnlFbnRyeSA9IHtcbiAgICAgIG9wZXJhdGlvbixcbiAgICAgIGJlZm9yZTogdGhpcy4jY3VycmVudCxcbiAgICAgIGFmdGVyOiArK3RoaXMuI25leHQsXG4gICAgfVxuICAgIHRoaXMuI3VuZG8ucHVzaChlbnRyeSlcbiAgICBpZiAodGhpcy4jdW5kby5sZW5ndGggPiB0aGlzLiNsaW1pdCkge1xuICAgICAgdGhpcy4jdW5kby5zaGlmdCgpXG4gICAgfVxuICAgIHRoaXMuI3JlZG8ubGVuZ3RoID0gMFxuICAgIHRoaXMuI2N1cnJlbnQgPSBlbnRyeS5hZnRlclxuICB9XG5cbiAgdW5kbygpOiBPcGVyYXRpb24gfCB1bmRlZmluZWQge1xuICAgIGNvbnN0IGVudHJ5ID0gdGhpcy4jdW5kby5wb3AoKVxuICAgIGlmICghZW50cnkpIHJldHVybiB1bmRlZmluZWRcbiAgICB0aGlzLiNyZWRvLnB1c2goZW50cnkpXG4gICAgdGhpcy4jY3VycmVudCA9IGVudHJ5LmJlZm9yZVxuICAgIHJldHVybiBlbnRyeS5vcGVyYXRpb25cbiAgfVxuXG4gIHJlZG8oKTogT3BlcmF0aW9uIHwgdW5kZWZpbmVkIHtcbiAgICBjb25zdCBlbnRyeSA9IHRoaXMuI3JlZG8ucG9wKClcbiAgICBpZiAoIWVudHJ5KSByZXR1cm4gdW5kZWZpbmVkXG4gICAgdGhpcy4jdW5kby5wdXNoKGVudHJ5KVxuICAgIHRoaXMuI2N1cnJlbnQgPSBlbnRyeS5hZnRlclxuICAgIHJldHVybiBlbnRyeS5vcGVyYXRpb25cbiAgfVxuXG4gIGNsZWFyKCk6IHZvaWQge1xuICAgIHRoaXMuI3VuZG8ubGVuZ3RoID0gMFxuICAgIHRoaXMuI3JlZG8ubGVuZ3RoID0gMFxuICAgIHRoaXMuI2N1cnJlbnQgPSAwXG4gICAgdGhpcy4jbmV4dCA9IDBcbiAgfVxuXG4gIHNldExpbWl0KGxpbWl0OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLiNsaW1pdCA9IE1hdGgubWF4KDEsIE1hdGguZmxvb3IobGltaXQpKVxuICAgIHdoaWxlICh0aGlzLiN1bmRvLmxlbmd0aCA+IHRoaXMuI2xpbWl0KSB7XG4gICAgICB0aGlzLiN1bmRvLnNoaWZ0KClcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgdHlwZSB7IERpc3BsYXlUeXBlLCBKc29uT2JqZWN0LCBKc29uVHlwZSwgSnNvblZhbHVlIH0gZnJvbSBcIi4vdHlwZXMuanNcIlxuXG5leHBvcnQgZnVuY3Rpb24gaXNKc29uT2JqZWN0KHZhbHVlOiBKc29uVmFsdWUpOiB2YWx1ZSBpcyBKc29uT2JqZWN0IHtcbiAgcmV0dXJuIHR5cGVvZiB2YWx1ZSA9PT0gXCJvYmplY3RcIiAmJiB2YWx1ZSAhPT0gbnVsbCAmJiAhQXJyYXkuaXNBcnJheSh2YWx1ZSlcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzQ29udGFpbmVyKHZhbHVlOiBKc29uVmFsdWUpOiB2YWx1ZSBpcyBKc29uVmFsdWVbXSB8IEpzb25PYmplY3Qge1xuICByZXR1cm4gQXJyYXkuaXNBcnJheSh2YWx1ZSkgfHwgaXNKc29uT2JqZWN0KHZhbHVlKVxufVxuXG5leHBvcnQgZnVuY3Rpb24ganNvblR5cGVPZih2YWx1ZTogSnNvblZhbHVlKTogSnNvblR5cGUge1xuICBpZiAodmFsdWUgPT09IG51bGwpIHJldHVybiBcIm51bGxcIlxuICBpZiAoQXJyYXkuaXNBcnJheSh2YWx1ZSkpIHJldHVybiBcImFycmF5XCJcbiAgaWYgKGlzSnNvbk9iamVjdCh2YWx1ZSkpIHJldHVybiBcIm9iamVjdFwiXG4gIHJldHVybiB0eXBlb2YgdmFsdWUgYXMgXCJzdHJpbmdcIiB8IFwibnVtYmVyXCIgfCBcImJvb2xlYW5cIlxufVxuXG4vKipcbiAqIE1pcnJvcnMgdGhlIHR5cGUgbGFiZWxzIHVzZWQgYnkgYEBhbmR5cGYvanNvbi12aWV3ZXJgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gZGlzcGxheVR5cGVPZih2YWx1ZTogSnNvblZhbHVlKTogRGlzcGxheVR5cGUge1xuICBzd2l0Y2ggKGpzb25UeXBlT2YodmFsdWUpKSB7XG4gICAgY2FzZSBcIm51bWJlclwiOlxuICAgICAgcmV0dXJuIE51bWJlci5pc0ludGVnZXIodmFsdWUgYXMgbnVtYmVyKSA/IFwiaW50XCIgOiBcImZsb2F0XCJcbiAgICBjYXNlIFwiYm9vbGVhblwiOlxuICAgICAgcmV0dXJuIFwiYm9vbFwiXG4gICAgZGVmYXVsdDpcbiAgICAgIHJldHVybiBqc29uVHlwZU9mKHZhbHVlKSBhcyBEaXNwbGF5VHlwZVxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc1VybCh2YWx1ZTogSnNvblZhbHVlKTogdmFsdWUgaXMgc3RyaW5nIHtcbiAgaWYgKHR5cGVvZiB2YWx1ZSAhPT0gXCJzdHJpbmdcIikgcmV0dXJuIGZhbHNlXG4gIGlmICghL15odHRwcz86XFwvXFwvL2kudGVzdCh2YWx1ZSkpIHJldHVybiBmYWxzZVxuICB0cnkge1xuICAgIHJldHVybiBCb29sZWFuKG5ldyBVUkwodmFsdWUpKVxuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZmFsc2VcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gYXNzZXJ0SnNvblZhbHVlKHZhbHVlOiB1bmtub3duLCBwYXRoID0gXCIkXCIsIHNlZW4gPSBuZXcgU2V0PG9iamVjdD4oKSk6IGFzc2VydHMgdmFsdWUgaXMgSnNvblZhbHVlIHtcbiAgaWYgKHZhbHVlID09PSBudWxsKSByZXR1cm5cbiAgY29uc3QgdHlwZSA9IHR5cGVvZiB2YWx1ZVxuICBpZiAodHlwZSA9PT0gXCJzdHJpbmdcIiB8fCB0eXBlID09PSBcImJvb2xlYW5cIikgcmV0dXJuXG4gIGlmICh0eXBlID09PSBcIm51bWJlclwiKSB7XG4gICAgaWYgKCFOdW1iZXIuaXNGaW5pdGUodmFsdWUgYXMgbnVtYmVyKSkge1xuICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcihgSW52YWxpZCBKU09OIG51bWJlciBhdCAke3BhdGh9YClcbiAgICB9XG4gICAgcmV0dXJuXG4gIH1cbiAgaWYgKHR5cGUgIT09IFwib2JqZWN0XCIpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKGBWYWx1ZSBhdCAke3BhdGh9IGlzIG5vdCBKU09OIHNlcmlhbGl6YWJsZWApXG4gIH1cblxuICBjb25zdCBvYmplY3RWYWx1ZSA9IHZhbHVlIGFzIG9iamVjdFxuICBpZiAoc2Vlbi5oYXMob2JqZWN0VmFsdWUpKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcihgQ2lyY3VsYXIgb3Igc2hhcmVkIHJlZmVyZW5jZSBhdCAke3BhdGh9YClcbiAgfVxuICBzZWVuLmFkZChvYmplY3RWYWx1ZSlcblxuICBpZiAoQXJyYXkuaXNBcnJheShvYmplY3RWYWx1ZSkpIHtcbiAgICAvLyBJdGVyYXRlIGJ5IGluZGV4IGluc3RlYWQgb2YgZm9yRWFjaCBzbyBzcGFyc2UgYXJyYXlzIGFyZSByZWplY3RlZC5cbiAgICBmb3IgKGxldCBpbmRleCA9IDA7IGluZGV4IDwgb2JqZWN0VmFsdWUubGVuZ3RoOyBpbmRleCArPSAxKSB7XG4gICAgICBhc3NlcnRKc29uVmFsdWUob2JqZWN0VmFsdWVbaW5kZXhdLCBgJHtwYXRofVske2luZGV4fV1gLCBzZWVuKVxuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBjb25zdCBwcm90b3R5cGUgPSBPYmplY3QuZ2V0UHJvdG90eXBlT2Yob2JqZWN0VmFsdWUpXG4gICAgaWYgKHByb3RvdHlwZSAhPT0gT2JqZWN0LnByb3RvdHlwZSAmJiBwcm90b3R5cGUgIT09IG51bGwpIHtcbiAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoYFZhbHVlIGF0ICR7cGF0aH0gaXMgbm90IGEgcGxhaW4gSlNPTiBvYmplY3RgKVxuICAgIH1cbiAgICBmb3IgKGNvbnN0IFtrZXksIGNoaWxkXSBvZiBPYmplY3QuZW50cmllcyhvYmplY3RWYWx1ZSkpIHtcbiAgICAgIGFzc2VydEpzb25WYWx1ZShjaGlsZCwgYCR7cGF0aH0uJHtrZXl9YCwgc2VlbilcbiAgICB9XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNsb25lSnNvblZhbHVlPFQgZXh0ZW5kcyBKc29uVmFsdWU+KHZhbHVlOiBUKTogVCB7XG4gIGlmICh0eXBlb2Ygc3RydWN0dXJlZENsb25lID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICByZXR1cm4gc3RydWN0dXJlZENsb25lKHZhbHVlKVxuICB9XG4gIHJldHVybiBKU09OLnBhcnNlKEpTT04uc3RyaW5naWZ5KHZhbHVlKSkgYXMgVFxufVxuXG5jb25zdCBKU09OX05VTUJFUiA9IC9eLT8oPzowfFsxLTldXFxkKikoPzpcXC5cXGQrKT8oPzpbZUVdWystXT9cXGQrKT8kL1xuXG4vKipcbiAqIFBhcnNlcyBhIHN0cmljdCBKU09OIG51bWJlci4gVW5saWtlIGBOdW1iZXIoKWAsIHRoaXMgcmVqZWN0cyB2YWx1ZXMgc3VjaCBhc1xuICogYDB4MTBgLCBgSW5maW5pdHlgIGFuZCBlbXB0eSBzdHJpbmdzIHRoYXQgd291bGQgbm90IGJlIHZhbGlkIEpTT04uXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBwYXJzZUpzb25OdW1iZXIoaW5wdXQ6IHN0cmluZyk6IG51bWJlciB8IG51bGwge1xuICBjb25zdCB0cmltbWVkID0gaW5wdXQudHJpbSgpXG4gIGlmICghSlNPTl9OVU1CRVIudGVzdCh0cmltbWVkKSkgcmV0dXJuIG51bGxcbiAgY29uc3QgdmFsdWUgPSBOdW1iZXIodHJpbW1lZClcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2YWx1ZSkgPyB2YWx1ZSA6IG51bGxcbn1cbiIsICJpbXBvcnQgdHlwZSB7IEpzb25PYmplY3QsIEpzb25WYWx1ZSB9IGZyb20gXCIuL3R5cGVzLmpzXCJcbmltcG9ydCB7IGlzSnNvbk9iamVjdCB9IGZyb20gXCIuL3ZhbHVlLmpzXCJcblxuY29uc3QgQVJSQVlfSU5ERVggPSAvXig/OjB8WzEtOV1cXGQqKSQvXG5cbmV4cG9ydCBmdW5jdGlvbiBlc2NhcGVTZWdtZW50KHNlZ21lbnQ6IHN0cmluZyk6IHN0cmluZyB7XG4gIHJldHVybiBzZWdtZW50LnJlcGxhY2UoL34vZywgXCJ+MFwiKS5yZXBsYWNlKC9cXC8vZywgXCJ+MVwiKVxufVxuXG5leHBvcnQgZnVuY3Rpb24gdW5lc2NhcGVTZWdtZW50KHNlZ21lbnQ6IHN0cmluZyk6IHN0cmluZyB7XG4gIHJldHVybiBzZWdtZW50LnJlcGxhY2UoL34xL2csIFwiL1wiKS5yZXBsYWNlKC9+MC9nLCBcIn5cIilcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHRvUG9pbnRlcihzZWdtZW50czogcmVhZG9ubHkgc3RyaW5nW10pOiBzdHJpbmcge1xuICByZXR1cm4gc2VnbWVudHMubWFwKChzZWdtZW50KSA9PiBgLyR7ZXNjYXBlU2VnbWVudChzZWdtZW50KX1gKS5qb2luKFwiXCIpXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBwYXJzZVBvaW50ZXIocG9pbnRlcjogc3RyaW5nKTogc3RyaW5nW10ge1xuICBpZiAocG9pbnRlciA9PT0gXCJcIikgcmV0dXJuIFtdXG4gIGlmICghcG9pbnRlci5zdGFydHNXaXRoKFwiL1wiKSkge1xuICAgIHRocm93IG5ldyBFcnJvcihgSW52YWxpZCBKU09OIFBvaW50ZXIgXCIke3BvaW50ZXJ9XCI6IG11c3QgYmUgZW1wdHkgb3Igc3RhcnQgd2l0aCBcIi9cImApXG4gIH1cbiAgcmV0dXJuIHBvaW50ZXIuc2xpY2UoMSkuc3BsaXQoXCIvXCIpLm1hcCh1bmVzY2FwZVNlZ21lbnQpXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjaGlsZFBvaW50ZXIocG9pbnRlcjogc3RyaW5nLCBzZWdtZW50OiBzdHJpbmcgfCBudW1iZXIpOiBzdHJpbmcge1xuICByZXR1cm4gYCR7cG9pbnRlcn0vJHtlc2NhcGVTZWdtZW50KFN0cmluZyhzZWdtZW50KSl9YFxufVxuXG5leHBvcnQgZnVuY3Rpb24gcGFyZW50UG9pbnRlcihwb2ludGVyOiBzdHJpbmcpOiBzdHJpbmcge1xuICBpZiAocG9pbnRlciA9PT0gXCJcIikge1xuICAgIHRocm93IG5ldyBFcnJvcihcIlRoZSByb290IHBvaW50ZXIgaGFzIG5vIHBhcmVudFwiKVxuICB9XG4gIGNvbnN0IGluZGV4ID0gcG9pbnRlci5sYXN0SW5kZXhPZihcIi9cIilcbiAgcmV0dXJuIGluZGV4IDw9IDAgPyBcIlwiIDogcG9pbnRlci5zbGljZSgwLCBpbmRleClcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGxhc3RTZWdtZW50KHBvaW50ZXI6IHN0cmluZyk6IHN0cmluZyB7XG4gIGlmIChwb2ludGVyID09PSBcIlwiKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKFwiVGhlIHJvb3QgcG9pbnRlciBoYXMgbm8gc2VnbWVudFwiKVxuICB9XG4gIHJldHVybiB1bmVzY2FwZVNlZ21lbnQocG9pbnRlci5zbGljZShwb2ludGVyLmxhc3RJbmRleE9mKFwiL1wiKSArIDEpKVxufVxuXG5leHBvcnQgZnVuY3Rpb24gYXJyYXlJbmRleChzZWdtZW50OiBzdHJpbmcsIGxlbmd0aDogbnVtYmVyLCBhbGxvd0VuZDogYm9vbGVhbik6IG51bWJlciB7XG4gIGlmIChzZWdtZW50ID09PSBcIi1cIikge1xuICAgIGlmIChhbGxvd0VuZCkgcmV0dXJuIGxlbmd0aFxuICAgIHRocm93IG5ldyBFcnJvcignVGhlIFwiLVwiIHRva2VuIGlzIG9ubHkgdmFsaWQgd2hlbiBpbnNlcnRpbmcnKVxuICB9XG4gIGlmICghQVJSQVlfSU5ERVgudGVzdChzZWdtZW50KSkge1xuICAgIHRocm93IG5ldyBFcnJvcihgSW52YWxpZCBhcnJheSBpbmRleCBcIiR7c2VnbWVudH1cImApXG4gIH1cbiAgY29uc3QgaW5kZXggPSBOdW1iZXIoc2VnbWVudClcbiAgY29uc3QgbWF4aW11bSA9IGFsbG93RW5kID8gbGVuZ3RoIDogbGVuZ3RoIC0gMVxuICBpZiAoaW5kZXggPiBtYXhpbXVtKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKGBBcnJheSBpbmRleCAke2luZGV4fSBpcyBvdXQgb2YgYm91bmRzYClcbiAgfVxuICByZXR1cm4gaW5kZXhcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldEF0KHJvb3Q6IEpzb25WYWx1ZSwgcG9pbnRlcjogc3RyaW5nKTogSnNvblZhbHVlIHtcbiAgbGV0IGN1cnJlbnQgPSByb290XG4gIGZvciAoY29uc3Qgc2VnbWVudCBvZiBwYXJzZVBvaW50ZXIocG9pbnRlcikpIHtcbiAgICBpZiAoQXJyYXkuaXNBcnJheShjdXJyZW50KSkge1xuICAgICAgY3VycmVudCA9IGN1cnJlbnRbYXJyYXlJbmRleChzZWdtZW50LCBjdXJyZW50Lmxlbmd0aCwgZmFsc2UpXSBhcyBKc29uVmFsdWVcbiAgICAgIGNvbnRpbnVlXG4gICAgfVxuICAgIGlmIChpc0pzb25PYmplY3QoY3VycmVudCkpIHtcbiAgICAgIGlmICghT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKGN1cnJlbnQsIHNlZ21lbnQpKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihgUGF0aCBcIiR7cG9pbnRlcn1cIiBkb2VzIG5vdCBleGlzdGApXG4gICAgICB9XG4gICAgICBjdXJyZW50ID0gY3VycmVudFtzZWdtZW50XSBhcyBKc29uVmFsdWVcbiAgICAgIGNvbnRpbnVlXG4gICAgfVxuICAgIHRocm93IG5ldyBFcnJvcihgQ2Fubm90IHJlc29sdmUgXCIke3BvaW50ZXJ9XCIgdGhyb3VnaCBhIHByaW1pdGl2ZSB2YWx1ZWApXG4gIH1cbiAgcmV0dXJuIGN1cnJlbnRcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHBhcmVudE9iamVjdChyb290OiBKc29uVmFsdWUsIHBvaW50ZXI6IHN0cmluZyk6IEpzb25PYmplY3Qge1xuICBjb25zdCBwYXJlbnQgPSBnZXRBdChyb290LCBwYXJlbnRQb2ludGVyKHBvaW50ZXIpKVxuICBpZiAoIWlzSnNvbk9iamVjdChwYXJlbnQpKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKGBQYXJlbnQgb2YgXCIke3BvaW50ZXJ9XCIgaXMgbm90IGFuIG9iamVjdGApXG4gIH1cbiAgcmV0dXJuIHBhcmVudFxufVxuIiwgImltcG9ydCB7IGFycmF5SW5kZXgsIGNoaWxkUG9pbnRlciwgZ2V0QXQsIGxhc3RTZWdtZW50LCBwYXJlbnRQb2ludGVyLCBwYXJzZVBvaW50ZXIgfSBmcm9tIFwiLi9qc29uLXBvaW50ZXIuanNcIlxuaW1wb3J0IHR5cGUgeyBKc29uT2JqZWN0LCBKc29uVmFsdWUgfSBmcm9tIFwiLi90eXBlcy5qc1wiXG5pbXBvcnQgeyBpc0pzb25PYmplY3QgfSBmcm9tIFwiLi92YWx1ZS5qc1wiXG5cbmV4cG9ydCB0eXBlIFNldE9wZXJhdGlvbiA9IHtcbiAga2luZDogXCJzZXRcIlxuICBwb2ludGVyOiBzdHJpbmdcbiAgdmFsdWU6IEpzb25WYWx1ZVxuICBwcmV2aW91czogSnNvblZhbHVlXG59XG5cbmV4cG9ydCB0eXBlIEluc2VydE9wZXJhdGlvbiA9IHtcbiAga2luZDogXCJpbnNlcnRcIlxuICBwb2ludGVyOiBzdHJpbmdcbiAgdmFsdWU6IEpzb25WYWx1ZVxufVxuXG5leHBvcnQgdHlwZSBEZWxldGVPcGVyYXRpb24gPSB7XG4gIGtpbmQ6IFwiZGVsZXRlXCJcbiAgcG9pbnRlcjogc3RyaW5nXG4gIHZhbHVlOiBKc29uVmFsdWVcbiAgLyoqIFBvc2l0aW9uIGluIHRoZSBwYXJlbnQgb2JqZWN0LCB1c2VkIHRvIHJlc3RvcmUga2V5IG9yZGVyIG9uIHVuZG8uICovXG4gIGluZGV4PzogbnVtYmVyXG59XG5cbmV4cG9ydCB0eXBlIFJlbmFtZU9wZXJhdGlvbiA9IHtcbiAga2luZDogXCJyZW5hbWVcIlxuICBwYXJlbnQ6IHN0cmluZ1xuICBwcmV2aW91c0tleTogc3RyaW5nXG4gIG5leHRLZXk6IHN0cmluZ1xufVxuXG5leHBvcnQgdHlwZSBPcGVyYXRpb24gPSBTZXRPcGVyYXRpb24gfCBJbnNlcnRPcGVyYXRpb24gfCBEZWxldGVPcGVyYXRpb24gfCBSZW5hbWVPcGVyYXRpb25cblxuZnVuY3Rpb24gZGVmaW5lVmFsdWUodGFyZ2V0OiBKc29uT2JqZWN0LCBrZXk6IHN0cmluZywgdmFsdWU6IEpzb25WYWx1ZSk6IHZvaWQge1xuICBPYmplY3QuZGVmaW5lUHJvcGVydHkodGFyZ2V0LCBrZXksIHtcbiAgICB2YWx1ZSxcbiAgICB3cml0YWJsZTogdHJ1ZSxcbiAgICBlbnVtZXJhYmxlOiB0cnVlLFxuICAgIGNvbmZpZ3VyYWJsZTogdHJ1ZSxcbiAgfSlcbn1cblxuLyoqXG4gKiBNdXRhYmxlIEpTT04gZG9jdW1lbnQgYWRkcmVzc2VkIGJ5IEpTT04gUG9pbnRlci5cbiAqXG4gKiBUaGUgZG9jdW1lbnQgaXMgdGhlIGNhbm9uaWNhbCBzb3VyY2Ugb2YgdHJ1dGguIEV2ZXJ5IG11dGF0aW9uIHJldHVybnMgYW5cbiAqIG9wZXJhdGlvbiB0aGF0IGNhbiBiZSByZXZlcnRlZCwgd2hpY2gga2VlcHMgdW5kby9yZWRvIGNoZWFwIGZvciBsYXJnZVxuICogZG9jdW1lbnRzIChubyBzbmFwc2hvdHMpLlxuICovXG5leHBvcnQgY2xhc3MgSnNvbkRvY3VtZW50IHtcbiAgI3Jvb3Q6IEpzb25WYWx1ZVxuXG4gIGNvbnN0cnVjdG9yKHJvb3Q6IEpzb25WYWx1ZSkge1xuICAgIHRoaXMuI3Jvb3QgPSByb290XG4gIH1cblxuICBnZXQgcm9vdCgpOiBKc29uVmFsdWUge1xuICAgIHJldHVybiB0aGlzLiNyb290XG4gIH1cblxuICBnZXQocG9pbnRlcjogc3RyaW5nKTogSnNvblZhbHVlIHtcbiAgICByZXR1cm4gZ2V0QXQodGhpcy4jcm9vdCwgcG9pbnRlcilcbiAgfVxuXG4gIHNldChwb2ludGVyOiBzdHJpbmcsIHZhbHVlOiBKc29uVmFsdWUpOiBTZXRPcGVyYXRpb24ge1xuICAgIGNvbnN0IHByZXZpb3VzID0gZ2V0QXQodGhpcy4jcm9vdCwgcG9pbnRlcilcbiAgICB0aGlzLiNzZXRSYXcocG9pbnRlciwgdmFsdWUpXG4gICAgcmV0dXJuIHsga2luZDogXCJzZXRcIiwgcG9pbnRlciwgdmFsdWUsIHByZXZpb3VzIH1cbiAgfVxuXG4gIGluc2VydChwb2ludGVyOiBzdHJpbmcsIHZhbHVlOiBKc29uVmFsdWUpOiBJbnNlcnRPcGVyYXRpb24ge1xuICAgIGNvbnN0IHBhcmVudCA9IGdldEF0KHRoaXMuI3Jvb3QsIHBhcmVudFBvaW50ZXIocG9pbnRlcikpXG4gICAgY29uc3Qga2V5ID0gbGFzdFNlZ21lbnQocG9pbnRlcilcblxuICAgIGlmIChBcnJheS5pc0FycmF5KHBhcmVudCkpIHtcbiAgICAgIGNvbnN0IGluZGV4ID0gYXJyYXlJbmRleChrZXksIHBhcmVudC5sZW5ndGgsIHRydWUpXG4gICAgICBwYXJlbnQuc3BsaWNlKGluZGV4LCAwLCB2YWx1ZSlcbiAgICAgIHJldHVybiB7IGtpbmQ6IFwiaW5zZXJ0XCIsIHBvaW50ZXI6IGNoaWxkUG9pbnRlcihwYXJlbnRQb2ludGVyKHBvaW50ZXIpLCBpbmRleCksIHZhbHVlIH1cbiAgICB9XG5cbiAgICBpZiAoaXNKc29uT2JqZWN0KHBhcmVudCkpIHtcbiAgICAgIGlmIChPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwocGFyZW50LCBrZXkpKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihgS2V5IFwiJHtrZXl9XCIgYWxyZWFkeSBleGlzdHNgKVxuICAgICAgfVxuICAgICAgZGVmaW5lVmFsdWUocGFyZW50LCBrZXksIHZhbHVlKVxuICAgICAgcmV0dXJuIHsga2luZDogXCJpbnNlcnRcIiwgcG9pbnRlciwgdmFsdWUgfVxuICAgIH1cblxuICAgIHRocm93IG5ldyBFcnJvcihgQ2Fubm90IGluc2VydCBpbnRvIGEgcHJpbWl0aXZlIHZhbHVlIGF0IFwiJHtwYXJlbnRQb2ludGVyKHBvaW50ZXIpfVwiYClcbiAgfVxuXG4gIGRlbGV0ZShwb2ludGVyOiBzdHJpbmcpOiBEZWxldGVPcGVyYXRpb24ge1xuICAgIGlmIChwb2ludGVyID09PSBcIlwiKSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoXCJUaGUgcm9vdCB2YWx1ZSBjYW5ub3QgYmUgZGVsZXRlZFwiKVxuICAgIH1cblxuICAgIGNvbnN0IHZhbHVlID0gZ2V0QXQodGhpcy4jcm9vdCwgcG9pbnRlcilcbiAgICBjb25zdCBwYXJlbnQgPSBnZXRBdCh0aGlzLiNyb290LCBwYXJlbnRQb2ludGVyKHBvaW50ZXIpKVxuICAgIGNvbnN0IGtleSA9IGxhc3RTZWdtZW50KHBvaW50ZXIpXG5cbiAgICBpZiAoQXJyYXkuaXNBcnJheShwYXJlbnQpKSB7XG4gICAgICBwYXJlbnQuc3BsaWNlKGFycmF5SW5kZXgoa2V5LCBwYXJlbnQubGVuZ3RoLCBmYWxzZSksIDEpXG4gICAgICByZXR1cm4geyBraW5kOiBcImRlbGV0ZVwiLCBwb2ludGVyLCB2YWx1ZSB9XG4gICAgfVxuXG4gICAgaWYgKGlzSnNvbk9iamVjdChwYXJlbnQpKSB7XG4gICAgICBpZiAoIU9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChwYXJlbnQsIGtleSkpIHtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKGBLZXkgXCIke2tleX1cIiBkb2VzIG5vdCBleGlzdGApXG4gICAgICB9XG4gICAgICBjb25zdCBpbmRleCA9IE9iamVjdC5rZXlzKHBhcmVudCkuaW5kZXhPZihrZXkpXG4gICAgICBkZWxldGUgcGFyZW50W2tleV1cbiAgICAgIHJldHVybiB7IGtpbmQ6IFwiZGVsZXRlXCIsIHBvaW50ZXIsIHZhbHVlLCBpbmRleCB9XG4gICAgfVxuXG4gICAgdGhyb3cgbmV3IEVycm9yKGBDYW5ub3QgZGVsZXRlIGZyb20gYSBwcmltaXRpdmUgdmFsdWUgYXQgXCIke3BhcmVudFBvaW50ZXIocG9pbnRlcil9XCJgKVxuICB9XG5cbiAgcmVuYW1lKHBvaW50ZXI6IHN0cmluZywgbmV4dEtleTogc3RyaW5nKTogUmVuYW1lT3BlcmF0aW9uIHtcbiAgICBjb25zdCBwYXJlbnQgPSBwYXJlbnRQb2ludGVyKHBvaW50ZXIpXG4gICAgY29uc3QgcHJldmlvdXNLZXkgPSBsYXN0U2VnbWVudChwb2ludGVyKVxuICAgIHRoaXMuI3JlbmFtZVJhdyhwYXJlbnQsIHByZXZpb3VzS2V5LCBuZXh0S2V5KVxuICAgIHJldHVybiB7IGtpbmQ6IFwicmVuYW1lXCIsIHBhcmVudCwgcHJldmlvdXNLZXksIG5leHRLZXkgfVxuICB9XG5cbiAgYXBwbHkob3BlcmF0aW9uOiBPcGVyYXRpb24pOiB2b2lkIHtcbiAgICBzd2l0Y2ggKG9wZXJhdGlvbi5raW5kKSB7XG4gICAgICBjYXNlIFwic2V0XCI6XG4gICAgICAgIHRoaXMuI3NldFJhdyhvcGVyYXRpb24ucG9pbnRlciwgb3BlcmF0aW9uLnZhbHVlKVxuICAgICAgICByZXR1cm5cbiAgICAgIGNhc2UgXCJpbnNlcnRcIjpcbiAgICAgICAgdGhpcy4jaW5zZXJ0UmF3KG9wZXJhdGlvbi5wb2ludGVyLCBvcGVyYXRpb24udmFsdWUpXG4gICAgICAgIHJldHVyblxuICAgICAgY2FzZSBcImRlbGV0ZVwiOlxuICAgICAgICB0aGlzLiNkZWxldGVSYXcob3BlcmF0aW9uLnBvaW50ZXIpXG4gICAgICAgIHJldHVyblxuICAgICAgY2FzZSBcInJlbmFtZVwiOlxuICAgICAgICB0aGlzLiNyZW5hbWVSYXcob3BlcmF0aW9uLnBhcmVudCwgb3BlcmF0aW9uLnByZXZpb3VzS2V5LCBvcGVyYXRpb24ubmV4dEtleSlcbiAgICAgICAgcmV0dXJuXG4gICAgICBkZWZhdWx0OlxuICAgICAgICByZXR1cm4gYXNzZXJ0TmV2ZXIob3BlcmF0aW9uKVxuICAgIH1cbiAgfVxuXG4gIHJldmVydChvcGVyYXRpb246IE9wZXJhdGlvbik6IHZvaWQge1xuICAgIHN3aXRjaCAob3BlcmF0aW9uLmtpbmQpIHtcbiAgICAgIGNhc2UgXCJzZXRcIjpcbiAgICAgICAgdGhpcy4jc2V0UmF3KG9wZXJhdGlvbi5wb2ludGVyLCBvcGVyYXRpb24ucHJldmlvdXMpXG4gICAgICAgIHJldHVyblxuICAgICAgY2FzZSBcImluc2VydFwiOlxuICAgICAgICB0aGlzLiNkZWxldGVSYXcob3BlcmF0aW9uLnBvaW50ZXIpXG4gICAgICAgIHJldHVyblxuICAgICAgY2FzZSBcImRlbGV0ZVwiOlxuICAgICAgICB0aGlzLiNpbnNlcnRSYXcob3BlcmF0aW9uLnBvaW50ZXIsIG9wZXJhdGlvbi52YWx1ZSwgb3BlcmF0aW9uLmluZGV4KVxuICAgICAgICByZXR1cm5cbiAgICAgIGNhc2UgXCJyZW5hbWVcIjpcbiAgICAgICAgdGhpcy4jcmVuYW1lUmF3KG9wZXJhdGlvbi5wYXJlbnQsIG9wZXJhdGlvbi5uZXh0S2V5LCBvcGVyYXRpb24ucHJldmlvdXNLZXkpXG4gICAgICAgIHJldHVyblxuICAgICAgZGVmYXVsdDpcbiAgICAgICAgcmV0dXJuIGFzc2VydE5ldmVyKG9wZXJhdGlvbilcbiAgICB9XG4gIH1cblxuICAjc2V0UmF3KHBvaW50ZXI6IHN0cmluZywgdmFsdWU6IEpzb25WYWx1ZSk6IHZvaWQge1xuICAgIGlmIChwb2ludGVyID09PSBcIlwiKSB7XG4gICAgICB0aGlzLiNyb290ID0gdmFsdWVcbiAgICAgIHJldHVyblxuICAgIH1cblxuICAgIGNvbnN0IHBhcmVudCA9IGdldEF0KHRoaXMuI3Jvb3QsIHBhcmVudFBvaW50ZXIocG9pbnRlcikpXG4gICAgY29uc3Qga2V5ID0gbGFzdFNlZ21lbnQocG9pbnRlcilcblxuICAgIGlmIChBcnJheS5pc0FycmF5KHBhcmVudCkpIHtcbiAgICAgIHBhcmVudFthcnJheUluZGV4KGtleSwgcGFyZW50Lmxlbmd0aCwgZmFsc2UpXSA9IHZhbHVlXG4gICAgICByZXR1cm5cbiAgICB9XG5cbiAgICBpZiAoaXNKc29uT2JqZWN0KHBhcmVudCkpIHtcbiAgICAgIGlmICghT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKHBhcmVudCwga2V5KSkge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYEtleSBcIiR7a2V5fVwiIGRvZXMgbm90IGV4aXN0YClcbiAgICAgIH1cbiAgICAgIGRlZmluZVZhbHVlKHBhcmVudCwga2V5LCB2YWx1ZSlcbiAgICAgIHJldHVyblxuICAgIH1cblxuICAgIHRocm93IG5ldyBFcnJvcihgQ2Fubm90IHNldCBhIHZhbHVlIG9uIGEgcHJpbWl0aXZlIGF0IFwiJHtwYXJlbnRQb2ludGVyKHBvaW50ZXIpfVwiYClcbiAgfVxuXG4gICNpbnNlcnRSYXcocG9pbnRlcjogc3RyaW5nLCB2YWx1ZTogSnNvblZhbHVlLCBpbmRleD86IG51bWJlcik6IHZvaWQge1xuICAgIGlmIChwb2ludGVyID09PSBcIlwiKSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoXCJDYW5ub3QgaW5zZXJ0IGF0IHRoZSByb290IHBvaW50ZXJcIilcbiAgICB9XG5cbiAgICBjb25zdCBwYXJlbnQgPSBnZXRBdCh0aGlzLiNyb290LCBwYXJlbnRQb2ludGVyKHBvaW50ZXIpKVxuICAgIGNvbnN0IGtleSA9IGxhc3RTZWdtZW50KHBvaW50ZXIpXG5cbiAgICBpZiAoQXJyYXkuaXNBcnJheShwYXJlbnQpKSB7XG4gICAgICBwYXJlbnQuc3BsaWNlKGFycmF5SW5kZXgoa2V5LCBwYXJlbnQubGVuZ3RoLCB0cnVlKSwgMCwgdmFsdWUpXG4gICAgICByZXR1cm5cbiAgICB9XG5cbiAgICBpZiAoaXNKc29uT2JqZWN0KHBhcmVudCkpIHtcbiAgICAgIGlmIChPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwocGFyZW50LCBrZXkpKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihgS2V5IFwiJHtrZXl9XCIgYWxyZWFkeSBleGlzdHNgKVxuICAgICAgfVxuICAgICAgaWYgKGluZGV4ID09PSB1bmRlZmluZWQgfHwgaW5kZXggPj0gT2JqZWN0LmtleXMocGFyZW50KS5sZW5ndGgpIHtcbiAgICAgICAgZGVmaW5lVmFsdWUocGFyZW50LCBrZXksIHZhbHVlKVxuICAgICAgICByZXR1cm5cbiAgICAgIH1cbiAgICAgIHRoaXMuI2luc2VydE9iamVjdEtleUF0KHBhcmVudCwga2V5LCB2YWx1ZSwgaW5kZXgpXG4gICAgICByZXR1cm5cbiAgICB9XG5cbiAgICB0aHJvdyBuZXcgRXJyb3IoYENhbm5vdCBpbnNlcnQgaW50byBhIHByaW1pdGl2ZSB2YWx1ZWApXG4gIH1cblxuICAjaW5zZXJ0T2JqZWN0S2V5QXQocGFyZW50OiBKc29uT2JqZWN0LCBrZXk6IHN0cmluZywgdmFsdWU6IEpzb25WYWx1ZSwgaW5kZXg6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGVudHJpZXMgPSBPYmplY3QuZW50cmllcyhwYXJlbnQpXG4gICAgZW50cmllcy5zcGxpY2UoaW5kZXgsIDAsIFtrZXksIHZhbHVlXSlcbiAgICBmb3IgKGNvbnN0IGV4aXN0aW5nS2V5IG9mIE9iamVjdC5rZXlzKHBhcmVudCkpIHtcbiAgICAgIGRlbGV0ZSBwYXJlbnRbZXhpc3RpbmdLZXldXG4gICAgfVxuICAgIGZvciAoY29uc3QgW2VudHJ5S2V5LCBlbnRyeVZhbHVlXSBvZiBlbnRyaWVzKSB7XG4gICAgICBkZWZpbmVWYWx1ZShwYXJlbnQsIGVudHJ5S2V5LCBlbnRyeVZhbHVlKVxuICAgIH1cbiAgfVxuXG4gICNkZWxldGVSYXcocG9pbnRlcjogc3RyaW5nKTogdm9pZCB7XG4gICAgaWYgKHBvaW50ZXIgPT09IFwiXCIpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcihcIlRoZSByb290IHZhbHVlIGNhbm5vdCBiZSBkZWxldGVkXCIpXG4gICAgfVxuXG4gICAgY29uc3QgcGFyZW50ID0gZ2V0QXQodGhpcy4jcm9vdCwgcGFyZW50UG9pbnRlcihwb2ludGVyKSlcbiAgICBjb25zdCBrZXkgPSBsYXN0U2VnbWVudChwb2ludGVyKVxuXG4gICAgaWYgKEFycmF5LmlzQXJyYXkocGFyZW50KSkge1xuICAgICAgcGFyZW50LnNwbGljZShhcnJheUluZGV4KGtleSwgcGFyZW50Lmxlbmd0aCwgZmFsc2UpLCAxKVxuICAgICAgcmV0dXJuXG4gICAgfVxuXG4gICAgaWYgKGlzSnNvbk9iamVjdChwYXJlbnQpKSB7XG4gICAgICBkZWxldGUgcGFyZW50W2tleV1cbiAgICAgIHJldHVyblxuICAgIH1cblxuICAgIHRocm93IG5ldyBFcnJvcihgQ2Fubm90IGRlbGV0ZSBmcm9tIGEgcHJpbWl0aXZlIHZhbHVlYClcbiAgfVxuXG4gICNyZW5hbWVSYXcocGFyZW50UG9pbnRlclZhbHVlOiBzdHJpbmcsIHByZXZpb3VzS2V5OiBzdHJpbmcsIG5leHRLZXk6IHN0cmluZyk6IHZvaWQge1xuICAgIGlmIChwcmV2aW91c0tleSA9PT0gbmV4dEtleSkgcmV0dXJuXG5cbiAgICBjb25zdCBwYXJlbnQgPSBnZXRBdCh0aGlzLiNyb290LCBwYXJlbnRQb2ludGVyVmFsdWUpXG4gICAgaWYgKCFpc0pzb25PYmplY3QocGFyZW50KSkge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKFwiT25seSBvYmplY3Qga2V5cyBjYW4gYmUgcmVuYW1lZFwiKVxuICAgIH1cbiAgICBpZiAoIU9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChwYXJlbnQsIHByZXZpb3VzS2V5KSkge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKGBLZXkgXCIke3ByZXZpb3VzS2V5fVwiIGRvZXMgbm90IGV4aXN0YClcbiAgICB9XG4gICAgaWYgKE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChwYXJlbnQsIG5leHRLZXkpKSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoYEtleSBcIiR7bmV4dEtleX1cIiBhbHJlYWR5IGV4aXN0c2ApXG4gICAgfVxuXG4gICAgdGhpcy4jcmVidWlsZE9iamVjdEtleShwYXJlbnQsIHByZXZpb3VzS2V5LCBuZXh0S2V5KVxuICB9XG5cbiAgI3JlYnVpbGRPYmplY3RLZXkocGFyZW50OiBKc29uT2JqZWN0LCBwcmV2aW91c0tleTogc3RyaW5nLCBuZXh0S2V5OiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBlbnRyaWVzID0gT2JqZWN0LmVudHJpZXMocGFyZW50KVxuICAgIGZvciAoY29uc3Qga2V5IG9mIE9iamVjdC5rZXlzKHBhcmVudCkpIHtcbiAgICAgIGRlbGV0ZSBwYXJlbnRba2V5XVxuICAgIH1cbiAgICBmb3IgKGNvbnN0IFtrZXksIHZhbHVlXSBvZiBlbnRyaWVzKSB7XG4gICAgICBkZWZpbmVWYWx1ZShwYXJlbnQsIGtleSA9PT0gcHJldmlvdXNLZXkgPyBuZXh0S2V5IDoga2V5LCB2YWx1ZSlcbiAgICB9XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHVuaXF1ZUtleShwYXJlbnQ6IEpzb25PYmplY3QsIGJhc2UgPSBcIm5ld0tleVwiKTogc3RyaW5nIHtcbiAgaWYgKCFPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwocGFyZW50LCBiYXNlKSkgcmV0dXJuIGJhc2VcbiAgbGV0IGluZGV4ID0gMVxuICB3aGlsZSAoT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKHBhcmVudCwgYCR7YmFzZX0ke2luZGV4fWApKSB7XG4gICAgaW5kZXggKz0gMVxuICB9XG4gIHJldHVybiBgJHtiYXNlfSR7aW5kZXh9YFxufVxuXG5leHBvcnQgZnVuY3Rpb24gcG9pbnRlckV4aXN0cyhyb290OiBKc29uVmFsdWUsIHBvaW50ZXI6IHN0cmluZyk6IGJvb2xlYW4ge1xuICB0cnkge1xuICAgIGdldEF0KHJvb3QsIHBvaW50ZXIpXG4gICAgcmV0dXJuIHRydWVcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGZhbHNlXG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNlZ21lbnRzT2YocG9pbnRlcjogc3RyaW5nKTogc3RyaW5nW10ge1xuICByZXR1cm4gcGFyc2VQb2ludGVyKHBvaW50ZXIpXG59XG5cbmZ1bmN0aW9uIGFzc2VydE5ldmVyKHZhbHVlOiBuZXZlcik6IG5ldmVyIHtcbiAgdGhyb3cgbmV3IEVycm9yKGBVbnN1cHBvcnRlZCBvcGVyYXRpb246ICR7SlNPTi5zdHJpbmdpZnkodmFsdWUpfWApXG59XG4iLCAiaW1wb3J0IHR5cGUgeyBKc29uVHlwZSwgSnNvblZhbHVlIH0gZnJvbSBcIi4uL3R5cGVzLmpzXCJcbmltcG9ydCB7IGRpc3BsYXlUeXBlT2YsIGlzQ29udGFpbmVyLCBpc1VybCwganNvblR5cGVPZiB9IGZyb20gXCIuLi92YWx1ZS5qc1wiXG5cbmV4cG9ydCBpbnRlcmZhY2UgUm93VmlldyB7XG4gIGVsZW1lbnQ6IEhUTUxEaXZFbGVtZW50XG4gIHBvaW50ZXI6IHN0cmluZ1xuICBrZXk6IHN0cmluZyB8IG51bGxcbiAga2V5SXNJbmRleDogYm9vbGVhblxuICBsZXZlbDogbnVtYmVyXG4gIHZhbHVlOiBKc29uVmFsdWVcbiAgdHlwZTogSnNvblR5cGVcbiAgaGFzQ2hpbGRyZW46IGJvb2xlYW5cbiAgaXNFbXB0eTogYm9vbGVhblxuICBjaGlsZENvdW50OiBudW1iZXJcbiAgZXhwYW5kZWQ6IGJvb2xlYW5cbiAgbWF0ZXJpYWxpemVkOiBib29sZWFuXG4gIHJlbmRlcmVkQ2hpbGRyZW46IG51bWJlclxuICBlbnRyeUtleXM6IHN0cmluZ1tdIHwgbnVsbFxuICBrZXlFbGVtZW50OiBIVE1MRWxlbWVudCB8IG51bGxcbiAgdmFsdWVFbGVtZW50OiBIVE1MRWxlbWVudCB8IG51bGxcbiAgdmFsdWVXcmFwcGVyOiBIVE1MRWxlbWVudCB8IG51bGxcbiAgdHlwZUVsZW1lbnQ6IEhUTUxFbGVtZW50IHwgbnVsbFxuICBleHBhbmRJY29uOiBIVE1MRWxlbWVudCB8IG51bGxcbiAgaXRlbXNTaXplOiBIVE1MRWxlbWVudCB8IG51bGxcbiAga2V5VmFsdWVXcmFwcGVyOiBIVE1MRWxlbWVudFxuICBjaGlsZHJlbkNvbnRhaW5lcjogSFRNTERpdkVsZW1lbnRcbiAgcm93Q2xvc2luZzogSFRNTEVsZW1lbnQgfCBudWxsXG4gIGxvYWRNb3JlOiBIVE1MRWxlbWVudCB8IG51bGxcbiAgY2hpbGRyZW46IFJvd1ZpZXdbXVxufVxuXG5leHBvcnQgaW50ZXJmYWNlIENyZWF0ZVJvd0lucHV0IHtcbiAgcG9pbnRlcjogc3RyaW5nXG4gIGtleTogc3RyaW5nIHwgbnVsbFxuICBrZXlJc0luZGV4OiBib29sZWFuXG4gIHZhbHVlOiBKc29uVmFsdWVcbiAgbGV2ZWw6IG51bWJlclxuICBleHBhbmRlZDogYm9vbGVhblxuICBjaGlsZENvdW50OiBudW1iZXJcbn1cblxuZnVuY3Rpb24gc3BhbihjbGFzc05hbWU6IHN0cmluZywgdGV4dD86IHN0cmluZyk6IEhUTUxTcGFuRWxlbWVudCB7XG4gIGNvbnN0IGVsZW1lbnQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwic3BhblwiKVxuICBlbGVtZW50LmNsYXNzTmFtZSA9IGNsYXNzTmFtZVxuICBpZiAodGV4dCAhPT0gdW5kZWZpbmVkKSBlbGVtZW50LnRleHRDb250ZW50ID0gdGV4dFxuICByZXR1cm4gZWxlbWVudFxufVxuXG5jb25zdCBTVkdfTlMgPSBcImh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnXCJcblxuZnVuY3Rpb24gc3Ryb2tlSWNvbihwYXRoczogcmVhZG9ubHkgc3RyaW5nW10pOiBTVkdTVkdFbGVtZW50IHtcbiAgY29uc3Qgc3ZnID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudE5TKFNWR19OUywgXCJzdmdcIilcbiAgc3ZnLnNldEF0dHJpYnV0ZShcInZpZXdCb3hcIiwgXCIwIDAgMjQgMjRcIilcbiAgc3ZnLnNldEF0dHJpYnV0ZShcIndpZHRoXCIsIFwiMTZcIilcbiAgc3ZnLnNldEF0dHJpYnV0ZShcImhlaWdodFwiLCBcIjE2XCIpXG4gIHN2Zy5zZXRBdHRyaWJ1dGUoXCJmaWxsXCIsIFwibm9uZVwiKVxuICBzdmcuc2V0QXR0cmlidXRlKFwic3Ryb2tlXCIsIFwiY3VycmVudENvbG9yXCIpXG4gIHN2Zy5zZXRBdHRyaWJ1dGUoXCJzdHJva2Utd2lkdGhcIiwgXCIxLjhcIilcbiAgc3ZnLnNldEF0dHJpYnV0ZShcInN0cm9rZS1saW5lY2FwXCIsIFwicm91bmRcIilcbiAgc3ZnLnNldEF0dHJpYnV0ZShcInN0cm9rZS1saW5lam9pblwiLCBcInJvdW5kXCIpXG4gIHN2Zy5zZXRBdHRyaWJ1dGUoXCJhcmlhLWhpZGRlblwiLCBcInRydWVcIilcbiAgZm9yIChjb25zdCBkZWZpbml0aW9uIG9mIHBhdGhzKSB7XG4gICAgY29uc3QgcGF0aCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnROUyhTVkdfTlMsIFwicGF0aFwiKVxuICAgIHBhdGguc2V0QXR0cmlidXRlKFwiZFwiLCBkZWZpbml0aW9uKVxuICAgIHN2Zy5hcHBlbmRDaGlsZChwYXRoKVxuICB9XG4gIHJldHVybiBzdmdcbn1cblxuZnVuY3Rpb24gbW9yZUljb24oKTogU1ZHU1ZHRWxlbWVudCB7XG4gIGNvbnN0IHN2ZyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnROUyhTVkdfTlMsIFwic3ZnXCIpXG4gIHN2Zy5zZXRBdHRyaWJ1dGUoXCJ2aWV3Qm94XCIsIFwiMCAwIDI0IDI0XCIpXG4gIHN2Zy5zZXRBdHRyaWJ1dGUoXCJ3aWR0aFwiLCBcIjE2XCIpXG4gIHN2Zy5zZXRBdHRyaWJ1dGUoXCJoZWlnaHRcIiwgXCIxNlwiKVxuICBzdmcuc2V0QXR0cmlidXRlKFwiZmlsbFwiLCBcImN1cnJlbnRDb2xvclwiKVxuICBzdmcuc2V0QXR0cmlidXRlKFwic3Ryb2tlXCIsIFwibm9uZVwiKVxuICBzdmcuc2V0QXR0cmlidXRlKFwiYXJpYS1oaWRkZW5cIiwgXCJ0cnVlXCIpXG4gIGZvciAoY29uc3QgY3ggb2YgWzUsIDEyLCAxOV0pIHtcbiAgICBjb25zdCBjaXJjbGUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50TlMoU1ZHX05TLCBcImNpcmNsZVwiKVxuICAgIGNpcmNsZS5zZXRBdHRyaWJ1dGUoXCJjeFwiLCBTdHJpbmcoY3gpKVxuICAgIGNpcmNsZS5zZXRBdHRyaWJ1dGUoXCJjeVwiLCBcIjEyXCIpXG4gICAgY2lyY2xlLnNldEF0dHJpYnV0ZShcInJcIiwgXCIyXCIpXG4gICAgc3ZnLmFwcGVuZENoaWxkKGNpcmNsZSlcbiAgfVxuICByZXR1cm4gc3ZnXG59XG5cbmZ1bmN0aW9uIGFjdGlvbkJ1dHRvbihhY3Rpb246IHN0cmluZywgbGFiZWw6IHN0cmluZywgaWNvbjogXCJhZGRcIiB8IFwibW9yZVwiKTogSFRNTEJ1dHRvbkVsZW1lbnQge1xuICBjb25zdCBidXR0b24gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiYnV0dG9uXCIpXG4gIGJ1dHRvbi50eXBlID0gXCJidXR0b25cIlxuICBidXR0b24uY2xhc3NOYW1lID0gXCJpY29uLXdyYXBwZXIgcm93LWFjdGlvblwiXG4gIGJ1dHRvbi5kYXRhc2V0LmFjdGlvbiA9IGFjdGlvblxuICBidXR0b24udGl0bGUgPSBsYWJlbFxuICBidXR0b24uc2V0QXR0cmlidXRlKFwiYXJpYS1sYWJlbFwiLCBsYWJlbClcbiAgaWYgKGljb24gPT09IFwiYWRkXCIpIHtcbiAgICBidXR0b24uYXBwZW5kQ2hpbGQoc3Ryb2tlSWNvbihbXCJNMTIgNXYxNFwiLCBcIk01IDEyaDE0XCJdKSlcbiAgfSBlbHNlIHtcbiAgICBidXR0b24uYXBwZW5kQ2hpbGQobW9yZUljb24oKSlcbiAgfVxuICByZXR1cm4gYnV0dG9uXG59XG5cbmZ1bmN0aW9uIGZvcm1hdFZhbHVlKHZhbHVlOiBKc29uVmFsdWUpOiBzdHJpbmcge1xuICBpZiAodHlwZW9mIHZhbHVlID09PSBcInN0cmluZ1wiKSByZXR1cm4gYFwiJHt2YWx1ZX1cImBcbiAgaWYgKHZhbHVlID09PSBudWxsKSByZXR1cm4gXCJudWxsXCJcbiAgcmV0dXJuIFN0cmluZyh2YWx1ZSlcbn1cblxuZXhwb3J0IHsgZm9ybWF0VmFsdWUgfVxuXG4vKipcbiAqIEJ1aWxkcyB0aGUgRE9NIGZvciBhIHNpbmdsZSBKU09OIG5vZGUuIENoaWxkIHJvd3MgYXJlIGF0dGFjaGVkIGxhdGVyIGJ5IHRoZVxuICogcmVuZGVyZXIgc28gdGhhdCBjb2xsYXBzZWQgc3VidHJlZXMgYXJlIG5ldmVyIG1hdGVyaWFsaXplZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZVJvdyhpbnB1dDogQ3JlYXRlUm93SW5wdXQpOiBSb3dWaWV3IHtcbiAgY29uc3QgeyBwb2ludGVyLCBrZXksIGtleUlzSW5kZXgsIHZhbHVlLCBsZXZlbCwgZXhwYW5kZWQsIGNoaWxkQ291bnQgfSA9IGlucHV0XG4gIGNvbnN0IHR5cGUgPSBqc29uVHlwZU9mKHZhbHVlKVxuICBjb25zdCBoYXNDaGlsZHJlbiA9IGlzQ29udGFpbmVyKHZhbHVlKVxuICBjb25zdCBpc0VtcHR5ID0gaGFzQ2hpbGRyZW4gJiYgY2hpbGRDb3VudCA9PT0gMFxuICBjb25zdCBkaXNwbGF5VHlwZSA9IGRpc3BsYXlUeXBlT2YodmFsdWUpXG5cbiAgY29uc3QgZWxlbWVudCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIilcbiAgZWxlbWVudC5jbGFzc05hbWUgPSBgZGF0YS1yb3cke2hhc0NoaWxkcmVuID8gXCIgaGFzLWNoaWxkcmVuXCIgOiBcIlwifSR7aGFzQ2hpbGRyZW4gJiYgZXhwYW5kZWQgPyBcIiBleHBhbmRlZFwiIDogXCJcIn1gXG4gIGVsZW1lbnQuZGF0YXNldC5wb2ludGVyID0gcG9pbnRlclxuICBlbGVtZW50LmRhdGFzZXQubGV2ZWwgPSBTdHJpbmcobGV2ZWwpXG4gIGVsZW1lbnQuZGF0YXNldC50eXBlID0gdHlwZVxuICBlbGVtZW50LnNldEF0dHJpYnV0ZShcInBhcnRcIiwgXCJyb3dcIilcbiAgZWxlbWVudC5zZXRBdHRyaWJ1dGUoXCJyb2xlXCIsIFwidHJlZWl0ZW1cIilcbiAgZWxlbWVudC5zZXRBdHRyaWJ1dGUoXCJhcmlhLWxldmVsXCIsIFN0cmluZyhsZXZlbCArIDEpKVxuICBlbGVtZW50LnNldEF0dHJpYnV0ZShcImFyaWEtc2VsZWN0ZWRcIiwgXCJmYWxzZVwiKVxuICBlbGVtZW50LnRhYkluZGV4ID0gLTFcbiAgaWYgKGhhc0NoaWxkcmVuKSBlbGVtZW50LnNldEF0dHJpYnV0ZShcImFyaWEtZXhwYW5kZWRcIiwgU3RyaW5nKGV4cGFuZGVkKSlcbiAgZWxlbWVudC5zZXRBdHRyaWJ1dGUoXCJhcmlhLWxhYmVsXCIsIGtleSA9PT0gbnVsbCA/IFwiUm9vdCB2YWx1ZVwiIDogYFByb3BlcnR5ICR7a2V5fWApXG5cbiAgY29uc3Qgd3JhcHBlciA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJzcGFuXCIpXG4gIHdyYXBwZXIuY2xhc3NOYW1lID0gXCJrZXktdmFsdWUtd3JhcHBlclwiXG4gIGVsZW1lbnQuYXBwZW5kQ2hpbGQod3JhcHBlcilcblxuICBjb25zdCBjaGlsZHJlbkNvbnRhaW5lciA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIilcbiAgY2hpbGRyZW5Db250YWluZXIuY2xhc3NOYW1lID0gXCJjaGlsZHJlblwiXG4gIGNoaWxkcmVuQ29udGFpbmVyLnNldEF0dHJpYnV0ZShcInJvbGVcIiwgXCJncm91cFwiKVxuICBlbGVtZW50LmFwcGVuZENoaWxkKGNoaWxkcmVuQ29udGFpbmVyKVxuXG4gIGxldCBleHBhbmRJY29uOiBIVE1MRWxlbWVudCB8IG51bGwgPSBudWxsXG4gIGlmIChoYXNDaGlsZHJlbikge1xuICAgIGNvbnN0IGljb25XcmFwcGVyID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInNwYW5cIilcbiAgICBpY29uV3JhcHBlci5jbGFzc05hbWUgPSBcImV4cGFuZC13cmFwcGVyXCJcbiAgICBpY29uV3JhcHBlci5kYXRhc2V0LmFjdGlvbiA9IFwidG9nZ2xlXCJcbiAgICBpY29uV3JhcHBlci50aXRsZSA9IGV4cGFuZGVkID8gXCJDb2xsYXBzZSAoU2hpZnQrQ2xpY2sgdG8gY29sbGFwc2UgYWxsKVwiIDogXCJFeHBhbmQgKFNoaWZ0K0NsaWNrIHRvIGV4cGFuZCBhbGwpXCJcbiAgICBleHBhbmRJY29uID0gc3BhbihcImV4cGFuZCBpY29uIGNsaWNrYWJsZVwiKVxuICAgIGljb25XcmFwcGVyLmFwcGVuZENoaWxkKGV4cGFuZEljb24pXG4gICAgd3JhcHBlci5hcHBlbmRDaGlsZChpY29uV3JhcHBlcilcbiAgfSBlbHNlIGlmIChrZXkgIT09IG51bGwpIHtcbiAgICBjb25zdCBzcGFjZXIgPSBzcGFuKFwiZXhwYW5kLXNwYWNlclwiKVxuICAgIHNwYWNlci5zZXRBdHRyaWJ1dGUoXCJhcmlhLWhpZGRlblwiLCBcInRydWVcIilcbiAgICB3cmFwcGVyLmFwcGVuZENoaWxkKHNwYWNlcilcbiAgfVxuXG4gIGxldCBrZXlFbGVtZW50OiBIVE1MRWxlbWVudCB8IG51bGwgPSBudWxsXG4gIGlmIChrZXkgIT09IG51bGwpIHtcbiAgICBrZXlFbGVtZW50ID0gc3Bhbihga2V5IGNsaWNrYWJsZSR7a2V5SXNJbmRleCA/IFwiIG51bWJlclwiIDogXCJcIn1gLCBrZXkpXG4gICAga2V5RWxlbWVudC5kYXRhc2V0LnJvbGUgPSBcImtleVwiXG4gICAga2V5RWxlbWVudC50aXRsZSA9IFwiRG91YmxlLWNsaWNrIHRvIHJlbmFtZVwiXG4gICAgd3JhcHBlci5hcHBlbmRDaGlsZChrZXlFbGVtZW50KVxuXG4gICAgY29uc3QgY29sb24gPSBzcGFuKFwiY29sb25cIiwgXCI6XCIpXG4gICAgd3JhcHBlci5hcHBlbmRDaGlsZChjb2xvbilcbiAgfVxuXG4gIGxldCB2YWx1ZUVsZW1lbnQ6IEhUTUxFbGVtZW50IHwgbnVsbCA9IG51bGxcbiAgbGV0IHZhbHVlV3JhcHBlcjogSFRNTEVsZW1lbnQgfCBudWxsID0gbnVsbFxuICBsZXQgdHlwZUVsZW1lbnQ6IEhUTUxFbGVtZW50IHwgbnVsbCA9IG51bGxcbiAgbGV0IGl0ZW1zU2l6ZTogSFRNTEVsZW1lbnQgfCBudWxsID0gbnVsbFxuXG4gIGlmIChoYXNDaGlsZHJlbikge1xuICAgIHdyYXBwZXIuYXBwZW5kQ2hpbGQoc3BhbihcIm9wZW5pbmctcGFyZW50aGVzaXNcIiwgdHlwZSA9PT0gXCJhcnJheVwiID8gXCJbXCIgOiBcIntcIikpXG4gICAgd3JhcHBlci5hcHBlbmRDaGlsZChzcGFuKFwiZWxsaXBzaXMgY2xpY2thYmxlXCIsIFwiLi4uXCIpKVxuICAgIHdyYXBwZXIuYXBwZW5kQ2hpbGQoc3BhbihcImNsb3NpbmctcGFyZW50aGVzaXNcIiwgdHlwZSA9PT0gXCJhcnJheVwiID8gXCJdXCIgOiBcIn1cIikpXG5cbiAgICBpdGVtc1NpemUgPSBzcGFuKFwiaXRlbXMtc2l6ZVwiLCBgJHtjaGlsZENvdW50fSBpdGVtJHtjaGlsZENvdW50ID09PSAxID8gXCJcIiA6IFwic1wifWApXG4gICAgd3JhcHBlci5hcHBlbmRDaGlsZChpdGVtc1NpemUpXG4gIH0gZWxzZSB7XG4gICAgaWYgKGRpc3BsYXlUeXBlICE9PSBcIm51bGxcIikge1xuICAgICAgdHlwZUVsZW1lbnQgPSBzcGFuKFwidHlwZVwiLCBkaXNwbGF5VHlwZSlcbiAgICAgIHR5cGVFbGVtZW50LmRhdGFzZXQucm9sZSA9IFwidHlwZVwiXG4gICAgfVxuXG4gICAgdmFsdWVXcmFwcGVyID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInNwYW5cIilcbiAgICB2YWx1ZVdyYXBwZXIuY2xhc3NOYW1lID0gYHZhbHVlICR7ZGlzcGxheVR5cGV9YFxuICAgIHZhbHVlV3JhcHBlci5zZXRBdHRyaWJ1dGUoXCJwYXJ0XCIsIFwidmFsdWVcIilcbiAgICBpZiAodHlwZUVsZW1lbnQpIHZhbHVlV3JhcHBlci5hcHBlbmRDaGlsZCh0eXBlRWxlbWVudClcblxuICAgIHZhbHVlRWxlbWVudCA9IHNwYW4oXCJ2YWx1ZS1kYXRhXCIsIGZvcm1hdFZhbHVlKHZhbHVlKSlcbiAgICB2YWx1ZUVsZW1lbnQuZGF0YXNldC5yb2xlID0gXCJ2YWx1ZVwiXG4gICAgdmFsdWVFbGVtZW50LnRpdGxlID0gdHlwZSA9PT0gXCJib29sZWFuXCIgPyBcIkNsaWNrIHRvIHRvZ2dsZVwiIDogXCJDbGljayB0byBlZGl0XCJcbiAgICB2YWx1ZVdyYXBwZXIuYXBwZW5kQ2hpbGQodmFsdWVFbGVtZW50KVxuICAgIHdyYXBwZXIuYXBwZW5kQ2hpbGQodmFsdWVXcmFwcGVyKVxuXG4gICAgaWYgKGlzVXJsKHZhbHVlKSkge1xuICAgICAgY29uc3QgbGluayA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJhXCIpXG4gICAgICBsaW5rLmNsYXNzTmFtZSA9IFwiaWNvbi13cmFwcGVyIGxpbmstaWNvbi13cmFwcGVyXCJcbiAgICAgIGxpbmsuaHJlZiA9IHZhbHVlXG4gICAgICBsaW5rLnRhcmdldCA9IFwiX2JsYW5rXCJcbiAgICAgIGxpbmsucmVsID0gXCJub29wZW5lciBub3JlZmVycmVyXCJcbiAgICAgIGxpbmsudGl0bGUgPSBcIk9wZW4gVVJMIGluIGEgbmV3IHRhYlwiXG4gICAgICBsaW5rLnNldEF0dHJpYnV0ZShcImFyaWEtbGFiZWxcIiwgXCJPcGVuIFVSTCBpbiBhIG5ldyB0YWJcIilcbiAgICAgIGxpbmsuYXBwZW5kQ2hpbGQoc3BhbihcImxpbmsgaWNvblwiLCBcIlxcdTIxOTdcIikpXG4gICAgICB3cmFwcGVyLmFwcGVuZENoaWxkKGxpbmspXG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWN0aW9ucyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJzcGFuXCIpXG4gIGFjdGlvbnMuY2xhc3NOYW1lID0gXCJyb3ctYWN0aW9uc1wiXG4gIGlmIChoYXNDaGlsZHJlbikge1xuICAgIGFjdGlvbnMuYXBwZW5kQ2hpbGQoYWN0aW9uQnV0dG9uKFwiYWRkXCIsIHR5cGUgPT09IFwiYXJyYXlcIiA/IFwiQWRkIGl0ZW1cIiA6IFwiQWRkIHByb3BlcnR5XCIsIFwiYWRkXCIpKVxuICB9XG4gIGFjdGlvbnMuYXBwZW5kQ2hpbGQoYWN0aW9uQnV0dG9uKFwibWVudVwiLCBcIkFjdGlvbnNcIiwgXCJtb3JlXCIpKVxuICB3cmFwcGVyLmFwcGVuZENoaWxkKGFjdGlvbnMpXG5cbiAgY29uc3QgY29weVdyYXBwZXIgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiYnV0dG9uXCIpXG4gIGNvcHlXcmFwcGVyLnR5cGUgPSBcImJ1dHRvblwiXG4gIGNvcHlXcmFwcGVyLmNsYXNzTmFtZSA9IFwiaWNvbi13cmFwcGVyIGNvcHktd3JhcHBlclwiXG4gIGNvcHlXcmFwcGVyLmRhdGFzZXQuYWN0aW9uID0gXCJjb3B5XCJcbiAgY29weVdyYXBwZXIudGl0bGUgPSBcIkNvcHkgdmFsdWVcIlxuICBjb3B5V3JhcHBlci5zZXRBdHRyaWJ1dGUoXCJhcmlhLWxhYmVsXCIsIFwiQ29weSB2YWx1ZVwiKVxuICBjb3B5V3JhcHBlci5hcHBlbmRDaGlsZChcbiAgICBzdHJva2VJY29uKFtcbiAgICAgIFwiTTkgOWgxMGEyIDIgMCAwIDEgMiAydjEwYTIgMiAwIDAgMS0yIDJIOWEyIDIgMCAwIDEtMi0yVjExYTIgMiAwIDAgMSAyLTJaXCIsXG4gICAgICBcIk01IDE1SDRhMiAyIDAgMCAxLTItMlY0YTIgMiAwIDAgMSAyLTJoOWEyIDIgMCAwIDEgMiAydjFcIixcbiAgICBdKVxuICApXG4gIHdyYXBwZXIuYXBwZW5kQ2hpbGQoY29weVdyYXBwZXIpXG5cbiAgcmV0dXJuIHtcbiAgICBlbGVtZW50LFxuICAgIHBvaW50ZXIsXG4gICAga2V5LFxuICAgIGtleUlzSW5kZXgsXG4gICAgbGV2ZWwsXG4gICAgdmFsdWUsXG4gICAgdHlwZSxcbiAgICBoYXNDaGlsZHJlbixcbiAgICBpc0VtcHR5LFxuICAgIGNoaWxkQ291bnQsXG4gICAgZXhwYW5kZWQsXG4gICAgbWF0ZXJpYWxpemVkOiBmYWxzZSxcbiAgICByZW5kZXJlZENoaWxkcmVuOiAwLFxuICAgIGVudHJ5S2V5czogbnVsbCxcbiAgICBrZXlFbGVtZW50LFxuICAgIHZhbHVlRWxlbWVudCxcbiAgICB2YWx1ZVdyYXBwZXIsXG4gICAgdHlwZUVsZW1lbnQsXG4gICAgZXhwYW5kSWNvbixcbiAgICBpdGVtc1NpemUsXG4gICAga2V5VmFsdWVXcmFwcGVyOiB3cmFwcGVyLFxuICAgIGNoaWxkcmVuQ29udGFpbmVyLFxuICAgIHJvd0Nsb3Npbmc6IG51bGwsXG4gICAgbG9hZE1vcmU6IG51bGwsXG4gICAgY2hpbGRyZW46IFtdLFxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB1cGRhdGVSb3dNZXRhKHJvdzogUm93Vmlldyk6IHZvaWQge1xuICBpZiAoIWlzQ29udGFpbmVyKHJvdy52YWx1ZSkpIHJldHVyblxuICBjb25zdCBjaGlsZENvdW50ID0gQXJyYXkuaXNBcnJheShyb3cudmFsdWUpID8gcm93LnZhbHVlLmxlbmd0aCA6IE9iamVjdC5rZXlzKHJvdy52YWx1ZSkubGVuZ3RoXG4gIHJvdy5jaGlsZENvdW50ID0gY2hpbGRDb3VudFxuICByb3cuaXNFbXB0eSA9IGNoaWxkQ291bnQgPT09IDBcbiAgaWYgKHJvdy5pdGVtc1NpemUpIHtcbiAgICByb3cuaXRlbXNTaXplLnRleHRDb250ZW50ID0gYCR7Y2hpbGRDb3VudH0gaXRlbSR7Y2hpbGRDb3VudCA9PT0gMSA/IFwiXCIgOiBcInNcIn1gXG4gIH1cbiAgcm93LmVsZW1lbnQuc2V0QXR0cmlidXRlKFwiYXJpYS1leHBhbmRlZFwiLCBTdHJpbmcocm93LmV4cGFuZGVkKSlcbiAgcm93LmVsZW1lbnQuY2xhc3NMaXN0LnRvZ2dsZShcImV4cGFuZGVkXCIsIHJvdy5leHBhbmRlZClcbn1cbiIsICJleHBvcnQgaW50ZXJmYWNlIFRvb2xiYXJDYWxsYmFja3Mge1xuICBvblVuZG86ICgpID0+IHZvaWRcbiAgb25SZWRvOiAoKSA9PiB2b2lkXG4gIG9uUmVzZXQ6ICgpID0+IHZvaWRcbiAgb25FeHBhbmRlZENoYW5nZTogKGV4cGFuZGVkOiBudW1iZXIpID0+IHZvaWRcbiAgb25JbmRlbnRDaGFuZ2U6IChpbmRlbnQ6IG51bWJlcikgPT4gdm9pZFxuICBvblNob3dEZXRhaWxzQ2hhbmdlOiAoc2hvdzogYm9vbGVhbikgPT4gdm9pZFxuICBvblNlYXJjaDogKHRlcm06IHN0cmluZykgPT4gdm9pZFxuICBvbk5hdmlnYXRlOiAoZGlyZWN0aW9uOiAxIHwgLTEpID0+IHZvaWRcbn1cblxuZXhwb3J0IGludGVyZmFjZSBUb29sYmFyU3RhdGUge1xuICBpbmRlbnQ6IG51bWJlclxuICBleHBhbmRlZDogbnVtYmVyXG4gIHNob3dEZXRhaWxzOiBib29sZWFuXG4gIGNhblVuZG86IGJvb2xlYW5cbiAgY2FuUmVkbzogYm9vbGVhblxuICByZWFkb25seTogYm9vbGVhblxufVxuXG5leHBvcnQgaW50ZXJmYWNlIFNlYXJjaEluZm8ge1xuICBjdXJyZW50OiBudW1iZXJcbiAgdG90YWw6IG51bWJlclxufVxuXG5mdW5jdGlvbiBpY29uQnV0dG9uKGljb25DbGFzczogc3RyaW5nLCB0aXRsZTogc3RyaW5nLCBsYWJlbDogc3RyaW5nKTogSFRNTEJ1dHRvbkVsZW1lbnQge1xuICBjb25zdCBidXR0b24gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiYnV0dG9uXCIpXG4gIGJ1dHRvbi50eXBlID0gXCJidXR0b25cIlxuICBidXR0b24uY2xhc3NOYW1lID0gXCJpY29uLXdyYXBwZXJcIlxuICBidXR0b24udGl0bGUgPSB0aXRsZVxuICBidXR0b24uc2V0QXR0cmlidXRlKFwiYXJpYS1sYWJlbFwiLCBsYWJlbClcbiAgY29uc3QgaWNvbiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJzcGFuXCIpXG4gIGljb24uY2xhc3NOYW1lID0gYGljb24gJHtpY29uQ2xhc3N9YFxuICBpY29uLnNldEF0dHJpYnV0ZShcImFyaWEtaGlkZGVuXCIsIFwidHJ1ZVwiKVxuICBidXR0b24uYXBwZW5kQ2hpbGQoaWNvbilcbiAgcmV0dXJuIGJ1dHRvblxufVxuXG5mdW5jdGlvbiBoaXN0b3J5SWNvbihkaXJlY3Rpb246IFwidW5kb1wiIHwgXCJyZWRvXCIpOiBTVkdTVkdFbGVtZW50IHtcbiAgY29uc3Qgc3ZnID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudE5TKFwiaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmdcIiwgXCJzdmdcIilcbiAgc3ZnLnNldEF0dHJpYnV0ZShcInZpZXdCb3hcIiwgXCIwIDAgMjQgMjRcIilcbiAgc3ZnLnNldEF0dHJpYnV0ZShcIndpZHRoXCIsIFwiMTZcIilcbiAgc3ZnLnNldEF0dHJpYnV0ZShcImhlaWdodFwiLCBcIjE2XCIpXG4gIHN2Zy5zZXRBdHRyaWJ1dGUoXCJmaWxsXCIsIFwibm9uZVwiKVxuICBzdmcuc2V0QXR0cmlidXRlKFwic3Ryb2tlXCIsIFwiY3VycmVudENvbG9yXCIpXG4gIHN2Zy5zZXRBdHRyaWJ1dGUoXCJzdHJva2Utd2lkdGhcIiwgXCIyXCIpXG4gIHN2Zy5zZXRBdHRyaWJ1dGUoXCJzdHJva2UtbGluZWNhcFwiLCBcInJvdW5kXCIpXG4gIHN2Zy5zZXRBdHRyaWJ1dGUoXCJzdHJva2UtbGluZWpvaW5cIiwgXCJyb3VuZFwiKVxuICBzdmcuc2V0QXR0cmlidXRlKFwiYXJpYS1oaWRkZW5cIiwgXCJ0cnVlXCIpXG5cbiAgY29uc3QgcGF0aHMgPVxuICAgIGRpcmVjdGlvbiA9PT0gXCJ1bmRvXCIgPyBbXCJNNyA1IDMgOWw0IDRcIiwgXCJNMyA5aDlhNCA0IDAgMCAxIDAgOGgtMlwiXSA6IFtcIk0xNyA1bDQgNC00IDRcIiwgXCJNMjEgOWgtOWE0IDQgMCAwIDAgMCA4aDJcIl1cblxuICBmb3IgKGNvbnN0IGRlZmluaXRpb24gb2YgcGF0aHMpIHtcbiAgICBjb25zdCBwYXRoID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudE5TKFwiaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmdcIiwgXCJwYXRoXCIpXG4gICAgcGF0aC5zZXRBdHRyaWJ1dGUoXCJkXCIsIGRlZmluaXRpb24pXG4gICAgc3ZnLmFwcGVuZENoaWxkKHBhdGgpXG4gIH1cbiAgcmV0dXJuIHN2Z1xufVxuXG5mdW5jdGlvbiB0b29sYmFyR3JvdXAoLi4uY2hpbGRyZW46IEhUTUxFbGVtZW50W10pOiBIVE1MRGl2RWxlbWVudCB7XG4gIGNvbnN0IGdyb3VwID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKVxuICBncm91cC5jbGFzc05hbWUgPSBcInRvb2xiYXItZ3JvdXBcIlxuICBncm91cC5hcHBlbmQoLi4uY2hpbGRyZW4pXG4gIHJldHVybiBncm91cFxufVxuXG4vKipcbiAqIENvbXBhY3QgdG9vbGJhciB3aXRoIHRoZSBzYW1lIHZpc3VhbCBsYW5ndWFnZSBhcyBgQGFuZHlwZi9qc29uLXZpZXdlcmAuXG4gKiBCdXR0b25zIGFyZSBnaG9zdCBjb250cm9sczsgaWNvbnMgZm9sbG93IHRoZSB0aGVtZSBmb3JlZ3JvdW5kIGluc3RlYWQgb2YgYVxuICogcGVybWFuZW50IGZpbGxlZCB0aWxlLlxuICovXG5leHBvcnQgY2xhc3MgVG9vbGJhciB7XG4gIHJlYWRvbmx5IGVsZW1lbnQ6IEhUTUxEaXZFbGVtZW50XG4gICNjYWxsYmFja3M6IFRvb2xiYXJDYWxsYmFja3NcbiAgI3N0YXRlOiBUb29sYmFyU3RhdGVcbiAgI3NlYXJjaElucHV0OiBIVE1MSW5wdXRFbGVtZW50XG4gICNzZWFyY2hDb3VudDogSFRNTFNwYW5FbGVtZW50XG4gICNwcmV2QnV0dG9uOiBIVE1MQnV0dG9uRWxlbWVudFxuICAjbmV4dEJ1dHRvbjogSFRNTEJ1dHRvbkVsZW1lbnRcbiAgI2luZm9JY29uOiBIVE1MU3BhbkVsZW1lbnRcbiAgI2luZm9CdXR0b246IEhUTUxCdXR0b25FbGVtZW50XG4gICN1bmRvQnV0dG9uOiBIVE1MQnV0dG9uRWxlbWVudFxuICAjcmVkb0J1dHRvbjogSFRNTEJ1dHRvbkVsZW1lbnRcbiAgI3Jlc2V0QnV0dG9uOiBIVE1MQnV0dG9uRWxlbWVudFxuICAjb3V0ZGVudEJ1dHRvbjogSFRNTEJ1dHRvbkVsZW1lbnRcblxuICBjb25zdHJ1Y3RvcihzdGF0ZTogVG9vbGJhclN0YXRlLCBjYWxsYmFja3M6IFRvb2xiYXJDYWxsYmFja3MpIHtcbiAgICB0aGlzLiNzdGF0ZSA9IHsgLi4uc3RhdGUgfVxuICAgIHRoaXMuI2NhbGxiYWNrcyA9IGNhbGxiYWNrc1xuXG4gICAgY29uc3QgdG9vbGJhciA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIilcbiAgICB0b29sYmFyLmNsYXNzTmFtZSA9IFwidG9vbGJhclwiXG4gICAgdG9vbGJhci5zZXRBdHRyaWJ1dGUoXCJwYXJ0XCIsIFwidG9vbGJhclwiKVxuICAgIHRoaXMuZWxlbWVudCA9IHRvb2xiYXJcblxuICAgIGNvbnN0IG9wdGlvbnMgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpXG4gICAgb3B0aW9ucy5jbGFzc05hbWUgPSBcIm9wdGlvbnNcIlxuICAgIHRvb2xiYXIuYXBwZW5kQ2hpbGQob3B0aW9ucylcblxuICAgIHRoaXMuI3VuZG9CdXR0b24gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiYnV0dG9uXCIpXG4gICAgdGhpcy4jdW5kb0J1dHRvbi50eXBlID0gXCJidXR0b25cIlxuICAgIHRoaXMuI3VuZG9CdXR0b24uY2xhc3NOYW1lID0gXCJpY29uLXdyYXBwZXJcIlxuICAgIHRoaXMuI3VuZG9CdXR0b24udGl0bGUgPSBcIlVuZG8gKEN0cmwrWilcIlxuICAgIHRoaXMuI3VuZG9CdXR0b24uc2V0QXR0cmlidXRlKFwiYXJpYS1sYWJlbFwiLCBcIlVuZG9cIilcbiAgICB0aGlzLiN1bmRvQnV0dG9uLmRhdGFzZXQudG9vbGJhciA9IFwidW5kb1wiXG4gICAgdGhpcy4jdW5kb0J1dHRvbi5hcHBlbmRDaGlsZChoaXN0b3J5SWNvbihcInVuZG9cIikpXG4gICAgdGhpcy4jdW5kb0J1dHRvbi5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgKCkgPT4gdGhpcy4jY2FsbGJhY2tzLm9uVW5kbygpKVxuXG4gICAgdGhpcy4jcmVkb0J1dHRvbiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJidXR0b25cIilcbiAgICB0aGlzLiNyZWRvQnV0dG9uLnR5cGUgPSBcImJ1dHRvblwiXG4gICAgdGhpcy4jcmVkb0J1dHRvbi5jbGFzc05hbWUgPSBcImljb24td3JhcHBlclwiXG4gICAgdGhpcy4jcmVkb0J1dHRvbi50aXRsZSA9IFwiUmVkbyAoQ3RybCtTaGlmdCtaKVwiXG4gICAgdGhpcy4jcmVkb0J1dHRvbi5zZXRBdHRyaWJ1dGUoXCJhcmlhLWxhYmVsXCIsIFwiUmVkb1wiKVxuICAgIHRoaXMuI3JlZG9CdXR0b24uZGF0YXNldC50b29sYmFyID0gXCJyZWRvXCJcbiAgICB0aGlzLiNyZWRvQnV0dG9uLmFwcGVuZENoaWxkKGhpc3RvcnlJY29uKFwicmVkb1wiKSlcbiAgICB0aGlzLiNyZWRvQnV0dG9uLmFkZEV2ZW50TGlzdGVuZXIoXCJjbGlja1wiLCAoKSA9PiB0aGlzLiNjYWxsYmFja3Mub25SZWRvKCkpXG5cbiAgICBvcHRpb25zLmFwcGVuZENoaWxkKHRvb2xiYXJHcm91cCh0aGlzLiN1bmRvQnV0dG9uLCB0aGlzLiNyZWRvQnV0dG9uKSlcblxuICAgIGNvbnN0IGV4cGFuZEJ1dHRvbiA9IGljb25CdXR0b24oXCJwbHVzXCIsIFwiRXhwYW5kIG9uZSBsZXZlbFwiLCBcIkV4cGFuZCBvbmUgbGV2ZWxcIilcbiAgICBleHBhbmRCdXR0b24uZGF0YXNldC50b29sYmFyID0gXCJleHBhbmRcIlxuICAgIGV4cGFuZEJ1dHRvbi5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgKCkgPT4ge1xuICAgICAgdGhpcy4jY2FsbGJhY2tzLm9uRXhwYW5kZWRDaGFuZ2UodGhpcy4jc3RhdGUuZXhwYW5kZWQgKyAxKVxuICAgIH0pXG5cbiAgICBjb25zdCBjb2xsYXBzZUJ1dHRvbiA9IGljb25CdXR0b24oXCJtaW51c1wiLCBcIkNvbGxhcHNlIG9uZSBsZXZlbFwiLCBcIkNvbGxhcHNlIG9uZSBsZXZlbFwiKVxuICAgIGNvbGxhcHNlQnV0dG9uLmRhdGFzZXQudG9vbGJhciA9IFwiY29sbGFwc2VcIlxuICAgIGNvbGxhcHNlQnV0dG9uLmFkZEV2ZW50TGlzdGVuZXIoXCJjbGlja1wiLCAoKSA9PiB7XG4gICAgICB0aGlzLiNjYWxsYmFja3Mub25FeHBhbmRlZENoYW5nZShNYXRoLm1heCgwLCB0aGlzLiNzdGF0ZS5leHBhbmRlZCAtIDEpKVxuICAgIH0pXG5cbiAgICBvcHRpb25zLmFwcGVuZENoaWxkKHRvb2xiYXJHcm91cChleHBhbmRCdXR0b24sIGNvbGxhcHNlQnV0dG9uKSlcblxuICAgIGNvbnN0IGluZGVudEJ1dHRvbiA9IGljb25CdXR0b24oXCJpbmRlbnRcIiwgXCJJbmNyZWFzZSBpbmRlbnRcIiwgXCJJbmNyZWFzZSBpbmRlbnRcIilcbiAgICBpbmRlbnRCdXR0b24uZGF0YXNldC50b29sYmFyID0gXCJpbmRlbnRcIlxuICAgIGluZGVudEJ1dHRvbi5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgKCkgPT4ge1xuICAgICAgdGhpcy4jY2FsbGJhY2tzLm9uSW5kZW50Q2hhbmdlKHRoaXMuI3N0YXRlLmluZGVudCArIDEpXG4gICAgfSlcblxuICAgIHRoaXMuI291dGRlbnRCdXR0b24gPSBpY29uQnV0dG9uKFwib3V0ZGVudFwiLCBcIkRlY3JlYXNlIGluZGVudFwiLCBcIkRlY3JlYXNlIGluZGVudFwiKVxuICAgIHRoaXMuI291dGRlbnRCdXR0b24uZGF0YXNldC50b29sYmFyID0gXCJvdXRkZW50XCJcbiAgICB0aGlzLiNvdXRkZW50QnV0dG9uLmFkZEV2ZW50TGlzdGVuZXIoXCJjbGlja1wiLCAoKSA9PiB7XG4gICAgICB0aGlzLiNjYWxsYmFja3Mub25JbmRlbnRDaGFuZ2UoTWF0aC5tYXgoMCwgdGhpcy4jc3RhdGUuaW5kZW50IC0gMSkpXG4gICAgfSlcblxuICAgIG9wdGlvbnMuYXBwZW5kQ2hpbGQodG9vbGJhckdyb3VwKGluZGVudEJ1dHRvbiwgdGhpcy4jb3V0ZGVudEJ1dHRvbikpXG5cbiAgICB0aGlzLiNpbmZvQnV0dG9uID0gaWNvbkJ1dHRvbihcImluZm9cIiwgXCJUb2dnbGUgZGV0YWlsc1wiLCBcIlRvZ2dsZSBkZXRhaWxzXCIpXG4gICAgdGhpcy4jaW5mb0J1dHRvbi5kYXRhc2V0LnRvb2xiYXIgPSBcImRldGFpbHNcIlxuICAgIG9wdGlvbnMuYXBwZW5kQ2hpbGQodG9vbGJhckdyb3VwKHRoaXMuI2luZm9CdXR0b24pKVxuICAgIHRoaXMuI2luZm9JY29uID0gdGhpcy4jaW5mb0J1dHRvbi5maXJzdEVsZW1lbnRDaGlsZCBhcyBIVE1MU3BhbkVsZW1lbnRcbiAgICB0aGlzLiNpbmZvQnV0dG9uLmFkZEV2ZW50TGlzdGVuZXIoXCJjbGlja1wiLCAoKSA9PiB7XG4gICAgICB0aGlzLiNjYWxsYmFja3Mub25TaG93RGV0YWlsc0NoYW5nZSghdGhpcy4jc3RhdGUuc2hvd0RldGFpbHMpXG4gICAgfSlcblxuICAgIGNvbnN0IHNlYXJjaFdyYXBwZXIgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpXG4gICAgc2VhcmNoV3JhcHBlci5jbGFzc05hbWUgPSBcInNlYXJjaC13cmFwcGVyXCJcbiAgICB0b29sYmFyLmFwcGVuZENoaWxkKHNlYXJjaFdyYXBwZXIpXG5cbiAgICBjb25zdCBzZWFyY2hJY29uID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInNwYW5cIilcbiAgICBzZWFyY2hJY29uLmNsYXNzTmFtZSA9IFwiaWNvbiBzZWFyY2hcIlxuICAgIHNlYXJjaEljb24uc2V0QXR0cmlidXRlKFwiYXJpYS1oaWRkZW5cIiwgXCJ0cnVlXCIpXG4gICAgc2VhcmNoV3JhcHBlci5hcHBlbmRDaGlsZChzZWFyY2hJY29uKVxuXG4gICAgdGhpcy4jc2VhcmNoSW5wdXQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiaW5wdXRcIilcbiAgICB0aGlzLiNzZWFyY2hJbnB1dC5jbGFzc05hbWUgPSBcInNlYXJjaC1pbnB1dFwiXG4gICAgdGhpcy4jc2VhcmNoSW5wdXQucGxhY2Vob2xkZXIgPSBcIlNlYXJjaFwiXG4gICAgdGhpcy4jc2VhcmNoSW5wdXQuc2V0QXR0cmlidXRlKFwiYXJpYS1sYWJlbFwiLCBcIlNlYXJjaCBrZXlzIGFuZCB2YWx1ZXNcIilcbiAgICB0aGlzLiNzZWFyY2hJbnB1dC5hZGRFdmVudExpc3RlbmVyKFwiaW5wdXRcIiwgKCkgPT4ge1xuICAgICAgdGhpcy4jY2FsbGJhY2tzLm9uU2VhcmNoKHRoaXMuI3NlYXJjaElucHV0LnZhbHVlKVxuICAgIH0pXG4gICAgdGhpcy4jc2VhcmNoSW5wdXQuYWRkRXZlbnRMaXN0ZW5lcihcImtleWRvd25cIiwgKGV2ZW50KSA9PiB7XG4gICAgICBpZiAoZXZlbnQua2V5ID09PSBcIkVudGVyXCIpIHtcbiAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKVxuICAgICAgICB0aGlzLiNjYWxsYmFja3Mub25OYXZpZ2F0ZShldmVudC5zaGlmdEtleSA/IC0xIDogMSlcbiAgICAgIH0gZWxzZSBpZiAoZXZlbnQua2V5ID09PSBcIkVzY2FwZVwiKSB7XG4gICAgICAgIHRoaXMuI3NlYXJjaElucHV0LnZhbHVlID0gXCJcIlxuICAgICAgICB0aGlzLiNjYWxsYmFja3Mub25TZWFyY2goXCJcIilcbiAgICAgIH1cbiAgICB9KVxuICAgIHNlYXJjaFdyYXBwZXIuYXBwZW5kQ2hpbGQodGhpcy4jc2VhcmNoSW5wdXQpXG5cbiAgICB0aGlzLiNzZWFyY2hDb3VudCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJzcGFuXCIpXG4gICAgdGhpcy4jc2VhcmNoQ291bnQuY2xhc3NOYW1lID0gXCJzZWFyY2gtY291bnRcIlxuICAgIHRoaXMuI3NlYXJjaENvdW50LnNldEF0dHJpYnV0ZShcImFyaWEtbGl2ZVwiLCBcInBvbGl0ZVwiKVxuICAgIHNlYXJjaFdyYXBwZXIuYXBwZW5kQ2hpbGQodGhpcy4jc2VhcmNoQ291bnQpXG5cbiAgICB0aGlzLiNwcmV2QnV0dG9uID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImJ1dHRvblwiKVxuICAgIHRoaXMuI3ByZXZCdXR0b24udHlwZSA9IFwiYnV0dG9uXCJcbiAgICB0aGlzLiNwcmV2QnV0dG9uLmNsYXNzTmFtZSA9IFwic2VhcmNoLWJ1dHRvbiBzZWFyY2gtbmF2IHByZXZcIlxuICAgIHRoaXMuI3ByZXZCdXR0b24udGl0bGUgPSBcIlByZXZpb3VzIG1hdGNoXCJcbiAgICB0aGlzLiNwcmV2QnV0dG9uLnNldEF0dHJpYnV0ZShcImFyaWEtbGFiZWxcIiwgXCJQcmV2aW91cyBtYXRjaFwiKVxuICAgIHRoaXMuI3ByZXZCdXR0b24udGV4dENvbnRlbnQgPSBcIlxcdTIwMzlcIlxuICAgIHRoaXMuI3ByZXZCdXR0b24uYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsICgpID0+IHRoaXMuI2NhbGxiYWNrcy5vbk5hdmlnYXRlKC0xKSlcbiAgICBzZWFyY2hXcmFwcGVyLmFwcGVuZENoaWxkKHRoaXMuI3ByZXZCdXR0b24pXG5cbiAgICB0aGlzLiNuZXh0QnV0dG9uID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImJ1dHRvblwiKVxuICAgIHRoaXMuI25leHRCdXR0b24udHlwZSA9IFwiYnV0dG9uXCJcbiAgICB0aGlzLiNuZXh0QnV0dG9uLmNsYXNzTmFtZSA9IFwic2VhcmNoLWJ1dHRvbiBzZWFyY2gtbmF2IG5leHRcIlxuICAgIHRoaXMuI25leHRCdXR0b24udGl0bGUgPSBcIk5leHQgbWF0Y2ggKEVudGVyKVwiXG4gICAgdGhpcy4jbmV4dEJ1dHRvbi5zZXRBdHRyaWJ1dGUoXCJhcmlhLWxhYmVsXCIsIFwiTmV4dCBtYXRjaFwiKVxuICAgIHRoaXMuI25leHRCdXR0b24udGV4dENvbnRlbnQgPSBcIlxcdTIwM2FcIlxuICAgIHRoaXMuI25leHRCdXR0b24uYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsICgpID0+IHRoaXMuI2NhbGxiYWNrcy5vbk5hdmlnYXRlKDEpKVxuICAgIHNlYXJjaFdyYXBwZXIuYXBwZW5kQ2hpbGQodGhpcy4jbmV4dEJ1dHRvbilcblxuICAgIGNvbnN0IHJlc2V0QnV0dG9uID0gaWNvbkJ1dHRvbihcInJlZnJlc2hcIiwgXCJSZXNldCB0byBpbml0aWFsIGRhdGFcIiwgXCJSZXNldCB0byBpbml0aWFsIGRhdGFcIilcbiAgICByZXNldEJ1dHRvbi5kYXRhc2V0LnRvb2xiYXIgPSBcInJlc2V0XCJcbiAgICByZXNldEJ1dHRvbi5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgKCkgPT4gdGhpcy4jY2FsbGJhY2tzLm9uUmVzZXQoKSlcbiAgICB0aGlzLiNyZXNldEJ1dHRvbiA9IHJlc2V0QnV0dG9uXG4gICAgY29uc3QgZm9vdGVyID0gdG9vbGJhckdyb3VwKHJlc2V0QnV0dG9uKVxuICAgIGZvb3Rlci5jbGFzc0xpc3QuYWRkKFwidG9vbGJhci1mb290ZXJcIilcbiAgICB0b29sYmFyLmFwcGVuZENoaWxkKGZvb3RlcilcblxuICAgIHRoaXMuI3JlbmRlclN0YXRlKClcbiAgfVxuXG4gIHNldFN0YXRlKG5leHQ6IFBhcnRpYWw8VG9vbGJhclN0YXRlPik6IHZvaWQge1xuICAgIHRoaXMuI3N0YXRlID0geyAuLi50aGlzLiNzdGF0ZSwgLi4ubmV4dCB9XG4gICAgdGhpcy4jcmVuZGVyU3RhdGUoKVxuICB9XG5cbiAgZ2V0IHN0YXRlKCk6IFRvb2xiYXJTdGF0ZSB7XG4gICAgcmV0dXJuIHsgLi4udGhpcy4jc3RhdGUgfVxuICB9XG5cbiAgc2V0U2VhcmNoSW5mbyh7IGN1cnJlbnQsIHRvdGFsIH06IFNlYXJjaEluZm8pOiB2b2lkIHtcbiAgICBpZiAodG90YWwgPiAwKSB7XG4gICAgICB0aGlzLiNzZWFyY2hDb3VudC50ZXh0Q29udGVudCA9XG4gICAgICAgIGN1cnJlbnQgPj0gMCA/IGAke2N1cnJlbnQgKyAxfS8ke3RvdGFsfWAgOiBgJHt0b3RhbH0gbWF0Y2gke3RvdGFsID09PSAxID8gXCJcIiA6IFwiZXNcIn1gXG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuI3NlYXJjaENvdW50LnRleHRDb250ZW50ID0gXCJcIlxuICAgIH1cbiAgICBjb25zdCBkaXNhYmxlZCA9IHRvdGFsIDw9IDBcbiAgICB0aGlzLiNwcmV2QnV0dG9uLmRpc2FibGVkID0gZGlzYWJsZWRcbiAgICB0aGlzLiNuZXh0QnV0dG9uLmRpc2FibGVkID0gZGlzYWJsZWRcbiAgfVxuXG4gIHNldFNlYXJjaFRlcm0odGVybTogc3RyaW5nKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuI3NlYXJjaElucHV0LnZhbHVlICE9PSB0ZXJtKSB7XG4gICAgICB0aGlzLiNzZWFyY2hJbnB1dC52YWx1ZSA9IHRlcm1cbiAgICB9XG4gIH1cblxuICAjcmVuZGVyU3RhdGUoKTogdm9pZCB7XG4gICAgdGhpcy4jdW5kb0J1dHRvbi5kaXNhYmxlZCA9ICF0aGlzLiNzdGF0ZS5jYW5VbmRvXG4gICAgdGhpcy4jcmVkb0J1dHRvbi5kaXNhYmxlZCA9ICF0aGlzLiNzdGF0ZS5jYW5SZWRvXG4gICAgdGhpcy4jcmVzZXRCdXR0b24uZGlzYWJsZWQgPSB0aGlzLiNzdGF0ZS5yZWFkb25seVxuICAgIHRoaXMuI291dGRlbnRCdXR0b24uZGlzYWJsZWQgPSB0aGlzLiNzdGF0ZS5pbmRlbnQgPD0gMFxuXG4gICAgdGhpcy4jaW5mb0ljb24uY2xhc3NMaXN0LnRvZ2dsZShcImFjdGl2ZVwiLCB0aGlzLiNzdGF0ZS5zaG93RGV0YWlscylcbiAgICB0aGlzLiNpbmZvQnV0dG9uLnNldEF0dHJpYnV0ZShcImFyaWEtcHJlc3NlZFwiLCBTdHJpbmcodGhpcy4jc3RhdGUuc2hvd0RldGFpbHMpKVxuICB9XG59XG4iLCAiaW1wb3J0IHsgY2hpbGRQb2ludGVyLCBnZXRBdCwgcGFyZW50UG9pbnRlciwgcGFyc2VQb2ludGVyIH0gZnJvbSBcIi4uL2pzb24tcG9pbnRlci5qc1wiXG5pbXBvcnQgdHlwZSB7IEpzb25FZGl0b3JPcHRpb25zLCBKc29uVHlwZSwgSnNvblZhbHVlLCBTZWFyY2hNYXRjaCB9IGZyb20gXCIuLi90eXBlcy5qc1wiXG5pbXBvcnQgeyBkaXNwbGF5VHlwZU9mLCBpc0NvbnRhaW5lciwgaXNKc29uT2JqZWN0LCBpc1VybCwganNvblR5cGVPZiwgcGFyc2VKc29uTnVtYmVyIH0gZnJvbSBcIi4uL3ZhbHVlLmpzXCJcbmltcG9ydCB7IGNyZWF0ZVJvdywgZm9ybWF0VmFsdWUsIHR5cGUgUm93VmlldyB9IGZyb20gXCIuL3Jvdy5qc1wiXG5pbXBvcnQgeyBUb29sYmFyIH0gZnJvbSBcIi4vdG9vbGJhci5qc1wiXG5cbmV4cG9ydCBpbnRlcmZhY2UgUmVuZGVyZXJDYWxsYmFja3Mge1xuICBvblNlbGVjdDogKHBvaW50ZXI6IHN0cmluZyB8IG51bGwpID0+IHZvaWRcbiAgb25Ub2dnbGU6IChwb2ludGVyOiBzdHJpbmcsIGV4cGFuZGVkOiBib29sZWFuKSA9PiB2b2lkXG4gIG9uQ29tbWl0VmFsdWU6IChwb2ludGVyOiBzdHJpbmcsIHZhbHVlOiBKc29uVmFsdWUpID0+IHZvaWRcbiAgb25Db21taXRLZXk6IChwb2ludGVyOiBzdHJpbmcsIG5leHRLZXk6IHN0cmluZykgPT4gdm9pZFxuICBvbklucHV0OiAocG9pbnRlcjogc3RyaW5nLCByYXc6IHN0cmluZywgdmFsdWU6IEpzb25WYWx1ZSB8IHVuZGVmaW5lZCwgdmFsaWQ6IGJvb2xlYW4pID0+IHZvaWRcbiAgb25BZGRDaGlsZDogKHBvaW50ZXI6IHN0cmluZykgPT4gdm9pZFxuICBvbkRlbGV0ZTogKHBvaW50ZXI6IHN0cmluZykgPT4gdm9pZFxuICBvbkR1cGxpY2F0ZTogKHBvaW50ZXI6IHN0cmluZykgPT4gdm9pZFxuICBvbkNoYW5nZVR5cGU6IChwb2ludGVyOiBzdHJpbmcsIHR5cGU6IEpzb25UeXBlKSA9PiB2b2lkXG4gIG9uVW5kbzogKCkgPT4gdm9pZFxuICBvblJlZG86ICgpID0+IHZvaWRcbiAgb25SZXNldDogKCkgPT4gdm9pZFxuICBvbkluZGVudENoYW5nZTogKGluZGVudDogbnVtYmVyKSA9PiB2b2lkXG4gIG9uRXhwYW5kZWRDaGFuZ2U6IChleHBhbmRlZDogbnVtYmVyKSA9PiB2b2lkXG4gIG9uU2hvd0RldGFpbHNDaGFuZ2U6IChzaG93OiBib29sZWFuKSA9PiB2b2lkXG59XG5cbmludGVyZmFjZSBFZGl0U3RhdGUge1xuICByb3c6IFJvd1ZpZXdcbiAgaW5wdXQ6IEhUTUxJbnB1dEVsZW1lbnQgfCBIVE1MVGV4dEFyZWFFbGVtZW50XG4gIG1vZGU6IFwidmFsdWVcIiB8IFwia2V5XCJcbiAgb3JpZ2luYWw6IEhUTUxFbGVtZW50XG4gIHNldHRsZWQ6IGJvb2xlYW5cbiAgZXJyb3I6IEhUTUxFbGVtZW50IHwgbnVsbFxufVxuXG50eXBlIFBhcnNlUmVzdWx0ID0geyBvazogdHJ1ZTsgdmFsdWU6IEpzb25WYWx1ZSB9IHwgeyBvazogZmFsc2U7IG1lc3NhZ2U6IHN0cmluZyB9XG5cbmNvbnN0IFRZUEVfQ0hPSUNFUzogcmVhZG9ubHkgSnNvblR5cGVbXSA9IFtcInN0cmluZ1wiLCBcIm51bWJlclwiLCBcImJvb2xlYW5cIiwgXCJudWxsXCIsIFwib2JqZWN0XCIsIFwiYXJyYXlcIl1cblxuLyoqXG4gKiBET00gcmVuZGVyZXIgYW5kIGludGVyYWN0aW9uIGxheWVyIGZvciB0aGUgZWRpdG9yLlxuICpcbiAqIFJvd3MgYXJlIG1hdGVyaWFsaXplZCBsYXppbHk6IGNvbGxhcHNlZCBzdWJ0cmVlcyBkbyBub3QgZXhpc3QgaW4gdGhlIERPTS5cbiAqIEFsbCByb3cgaW50ZXJhY3Rpb25zIHVzZSBldmVudCBkZWxlZ2F0aW9uIG9uIHRoZSBjb250YWluZXIsIHNvIGxhcmdlIHRyZWVzXG4gKiBkbyBub3QgYWxsb2NhdGUgb25lIGxpc3RlbmVyIHBlciBub2RlLlxuICovXG5leHBvcnQgY2xhc3MgUmVuZGVyZXIge1xuICByZWFkb25seSAjc2hhZG93Um9vdDogU2hhZG93Um9vdFxuICByZWFkb25seSAjY29udGFpbmVyOiBIVE1MRGl2RWxlbWVudFxuICByZWFkb25seSAjY29udGVudDogSFRNTERpdkVsZW1lbnRcbiAgcmVhZG9ubHkgI2NhbGxiYWNrczogUmVuZGVyZXJDYWxsYmFja3NcbiAgI29wdGlvbnM6IEpzb25FZGl0b3JPcHRpb25zXG4gICNyb290OiBKc29uVmFsdWUgfCB1bmRlZmluZWQgPSB1bmRlZmluZWRcbiAgI3Jvd3MgPSBuZXcgTWFwPHN0cmluZywgUm93Vmlldz4oKVxuICAjZXhwbGljaXRFeHBhbmRlZCA9IG5ldyBNYXA8c3RyaW5nLCBib29sZWFuPigpXG4gICNzZWxlY3RlZDogc3RyaW5nIHwgbnVsbCA9IG51bGxcbiAgI2VkaXRpbmc6IEVkaXRTdGF0ZSB8IG51bGwgPSBudWxsXG4gICNtZW51OiBIVE1MRGl2RWxlbWVudCB8IG51bGwgPSBudWxsXG4gICNtZW51Q2xlYW51cDogKCgpID0+IHZvaWQpIHwgbnVsbCA9IG51bGxcbiAgI3Rvb2xiYXI6IFRvb2xiYXIgfCBudWxsID0gbnVsbFxuICAjY2FuVW5kbyA9IGZhbHNlXG4gICNjYW5SZWRvID0gZmFsc2VcbiAgI3NlYXJjaFRlcm0gPSBcIlwiXG4gICNzZWFyY2hNYXRjaGVzOiBTZWFyY2hNYXRjaFtdID0gW11cbiAgI2N1cnJlbnRNYXRjaCA9IC0xXG5cbiAgY29uc3RydWN0b3Ioc2hhZG93Um9vdDogU2hhZG93Um9vdCwgb3B0aW9uczogSnNvbkVkaXRvck9wdGlvbnMsIGNhbGxiYWNrczogUmVuZGVyZXJDYWxsYmFja3MpIHtcbiAgICB0aGlzLiNzaGFkb3dSb290ID0gc2hhZG93Um9vdFxuICAgIHRoaXMuI29wdGlvbnMgPSB7IC4uLm9wdGlvbnMgfVxuICAgIHRoaXMuI2NhbGxiYWNrcyA9IGNhbGxiYWNrc1xuXG4gICAgY29uc3QgY29udGFpbmVyID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKVxuICAgIGNvbnRhaW5lci5jbGFzc05hbWUgPSBcImNvbnRhaW5lclwiXG4gICAgY29udGFpbmVyLnNldEF0dHJpYnV0ZShcInBhcnRcIiwgXCJjb250YWluZXJcIilcbiAgICB0aGlzLiNjb250YWluZXIgPSBjb250YWluZXJcblxuICAgIGNvbnN0IGNvbnRlbnQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpXG4gICAgY29udGVudC5jbGFzc05hbWUgPSBcImVkaXRvci1jb250ZW50XCJcbiAgICBjb250ZW50LnNldEF0dHJpYnV0ZShcInBhcnRcIiwgXCJjb250ZW50XCIpXG4gICAgY29udGVudC5zZXRBdHRyaWJ1dGUoXCJyb2xlXCIsIFwidHJlZVwiKVxuICAgIGNvbnRlbnQuc2V0QXR0cmlidXRlKFwiYXJpYS1sYWJlbFwiLCBcIkpTT04gZWRpdG9yXCIpXG4gICAgdGhpcy4jY29udGVudCA9IGNvbnRlbnRcblxuICAgIGNvbnRhaW5lci5hcHBlbmRDaGlsZChjb250ZW50KVxuICAgIHNoYWRvd1Jvb3QuYXBwZW5kQ2hpbGQoY29udGFpbmVyKVxuXG4gICAgY29udGFpbmVyLmFkZEV2ZW50TGlzdGVuZXIoXCJjbGlja1wiLCB0aGlzLiNoYW5kbGVDbGljaylcbiAgICBjb250YWluZXIuYWRkRXZlbnRMaXN0ZW5lcihcImRibGNsaWNrXCIsIHRoaXMuI2hhbmRsZURvdWJsZUNsaWNrKVxuICAgIGNvbnRhaW5lci5hZGRFdmVudExpc3RlbmVyKFwia2V5ZG93blwiLCB0aGlzLiNoYW5kbGVLZXlEb3duKVxuICAgIGNvbnRhaW5lci5hZGRFdmVudExpc3RlbmVyKFwiZm9jdXNpblwiLCB0aGlzLiNoYW5kbGVGb2N1c0luKVxuXG4gICAgdGhpcy4jYXBwbHlPcHRpb25zKClcbiAgfVxuXG4gIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgLy8gUHVibGljIEFQSSB1c2VkIGJ5IHRoZSBjdXN0b20gZWxlbWVudFxuICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbiAgc2V0T3B0aW9ucyhvcHRpb25zOiBKc29uRWRpdG9yT3B0aW9ucyk6IHZvaWQge1xuICAgIHRoaXMuI29wdGlvbnMgPSB7IC4uLm9wdGlvbnMgfVxuICAgIHRoaXMuI2FwcGx5T3B0aW9ucygpXG4gIH1cblxuICBzZXRSb290KHJvb3Q6IEpzb25WYWx1ZSB8IHVuZGVmaW5lZCk6IHZvaWQge1xuICAgIHRoaXMuI3Jvb3QgPSByb290XG4gIH1cblxuICBzZXRIaXN0b3J5U3RhdGUoY2FuVW5kbzogYm9vbGVhbiwgY2FuUmVkbzogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuI2NhblVuZG8gPSBjYW5VbmRvXG4gICAgdGhpcy4jY2FuUmVkbyA9IGNhblJlZG9cbiAgICB0aGlzLiN0b29sYmFyPy5zZXRTdGF0ZSh7IGNhblVuZG8sIGNhblJlZG8gfSlcbiAgfVxuXG4gIHNldERhdGEocm9vdDogSnNvblZhbHVlIHwgdW5kZWZpbmVkLCBwcmVzZXJ2ZUV4cGFuZGVkOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy4jcm9vdCA9IHJvb3RcbiAgICB0aGlzLiNzZWxlY3RlZCA9IG51bGxcbiAgICBpZiAoIXByZXNlcnZlRXhwYW5kZWQpIHtcbiAgICAgIHRoaXMuI2V4cGxpY2l0RXhwYW5kZWQuY2xlYXIoKVxuICAgIH1cbiAgICB0aGlzLiNzZWFyY2hUZXJtID0gXCJcIlxuICAgIHRoaXMuI3NlYXJjaE1hdGNoZXMgPSBbXVxuICAgIHRoaXMuI2N1cnJlbnRNYXRjaCA9IC0xXG4gICAgdGhpcy4jdG9vbGJhcj8uc2V0U2VhcmNoVGVybShcIlwiKVxuICAgIHRoaXMuI3Rvb2xiYXI/LnNldFNlYXJjaEluZm8oeyBjdXJyZW50OiAtMSwgdG90YWw6IDAgfSlcbiAgICB0aGlzLnJlbmRlcigpXG4gIH1cblxuICByZW5kZXIoKTogdm9pZCB7XG4gICAgY29uc3QgYWN0aXZlID0gdGhpcy4jc2hhZG93Um9vdC5hY3RpdmVFbGVtZW50XG4gICAgY29uc3QgcmVzdG9yZUZvY3VzID0gYWN0aXZlICE9PSBudWxsICYmIHRoaXMuI2NvbnRlbnQuY29udGFpbnMoYWN0aXZlKSAmJiB0aGlzLiNlZGl0aW5nID09PSBudWxsXG4gICAgdGhpcy4jY2FuY2VsRWRpdCgpXG4gICAgdGhpcy4jY2xvc2VNZW51KClcbiAgICB0aGlzLiNjbGVhckhpZ2hsaWdodHMoKVxuICAgIHRoaXMuI3Jvd3MuY2xlYXIoKVxuICAgIHRoaXMuI2NvbnRlbnQucmVwbGFjZUNoaWxkcmVuKClcblxuICAgIGlmICh0aGlzLiNyb290ID09PSB1bmRlZmluZWQpIHtcbiAgICAgIHRoaXMuI3NlbGVjdGVkID0gbnVsbFxuICAgICAgY29uc3QgZW1wdHkgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpXG4gICAgICBlbXB0eS5jbGFzc05hbWUgPSBcImVtcHR5LXN0YXRlXCJcbiAgICAgIGVtcHR5LnRleHRDb250ZW50ID0gXCJObyBKU09OIGRhdGFcIlxuICAgICAgdGhpcy4jY29udGVudC5hcHBlbmRDaGlsZChlbXB0eSlcbiAgICAgIHRoaXMuI3N5bmNUb29sYmFyKClcbiAgICAgIHJldHVyblxuICAgIH1cblxuICAgIGlmICh0aGlzLiNzZWxlY3RlZCAhPT0gbnVsbCAmJiAhdGhpcy4jcG9pbnRFeGlzdHModGhpcy4jc2VsZWN0ZWQpKSB7XG4gICAgICB0aGlzLiNzZWxlY3RlZCA9IG51bGxcbiAgICB9XG5cbiAgICBjb25zdCByb290Um93ID0gdGhpcy4jY3JlYXRlUm93KFwiXCIsIG51bGwsIGZhbHNlLCB0aGlzLiNyb290LCAwKVxuICAgIHRoaXMuI2NvbnRlbnQuYXBwZW5kQ2hpbGQocm9vdFJvdy5lbGVtZW50KVxuICAgIGlmIChyb290Um93Lmhhc0NoaWxkcmVuICYmIHJvb3RSb3cuZXhwYW5kZWQpIHtcbiAgICAgIHRoaXMuI21hdGVyaWFsaXplKHJvb3RSb3cpXG4gICAgfVxuICAgIHRoaXMuI3N5bmNUYWlsKHJvb3RSb3cpXG5cbiAgICBpZiAodGhpcy4jc2VsZWN0ZWQgIT09IG51bGwpIHtcbiAgICAgIGNvbnN0IHJvdyA9IHRoaXMuI3Jvd3MuZ2V0KHRoaXMuI3NlbGVjdGVkKVxuICAgICAgaWYgKHJvdykge1xuICAgICAgICB0aGlzLiNhcHBseVNlbGVjdGlvbkNsYXNzZXMocm93LCB0cnVlKVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy4jc2VsZWN0ZWQgPSBudWxsXG4gICAgICB9XG4gICAgfVxuICAgIGlmICh0aGlzLiNzZWxlY3RlZCA9PT0gbnVsbCkge1xuICAgICAgcm9vdFJvdy5lbGVtZW50LnRhYkluZGV4ID0gMFxuICAgIH1cblxuICAgIGlmIChyZXN0b3JlRm9jdXMpIHtcbiAgICAgIGNvbnN0IGZvY3VzUm93ID0gdGhpcy4jc2VsZWN0ZWQgIT09IG51bGwgPyB0aGlzLiNyb3dzLmdldCh0aGlzLiNzZWxlY3RlZCkgOiByb290Um93XG4gICAgICBmb2N1c1Jvdz8uZWxlbWVudC5mb2N1cyh7IHByZXZlbnRTY3JvbGw6IHRydWUgfSlcbiAgICB9XG5cbiAgICBpZiAodGhpcy4jc2VhcmNoVGVybSkge1xuICAgICAgdGhpcy5zZWFyY2godGhpcy4jc2VhcmNoVGVybSwgZmFsc2UpXG4gICAgfVxuXG4gICAgdGhpcy4jc3luY1Rvb2xiYXIoKVxuICB9XG5cbiAgcmVmcmVzaFJvdyhwb2ludGVyOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBpZiAodGhpcy4jcm9vdCA9PT0gdW5kZWZpbmVkKSByZXR1cm5cbiAgICBjb25zdCByb3cgPSB0aGlzLiNyb3dzLmdldChwb2ludGVyKVxuICAgIGlmICghcm93KSB7XG4gICAgICB0aGlzLnJlbmRlcigpXG4gICAgICByZXR1cm5cbiAgICB9XG5cbiAgICBjb25zdCBwYXJlbnQgPSByb3cuZWxlbWVudC5wYXJlbnRFbGVtZW50XG4gICAgaWYgKCFwYXJlbnQpIHtcbiAgICAgIHRoaXMucmVuZGVyKClcbiAgICAgIHJldHVyblxuICAgIH1cblxuICAgIGNvbnN0IGFjdGl2ZSA9IHRoaXMuI3NoYWRvd1Jvb3QuYWN0aXZlRWxlbWVudFxuICAgIGNvbnN0IHJlc3RvcmVGb2N1cyA9IGFjdGl2ZSAhPT0gbnVsbCAmJiByb3cuZWxlbWVudC5jb250YWlucyhhY3RpdmUpXG5cbiAgICB0aGlzLiNyZW1vdmVEZXNjZW5kYW50cyhyb3cpXG4gICAgY29uc3QgdmFsdWUgPSBnZXRBdCh0aGlzLiNyb290LCBwb2ludGVyKVxuICAgIGNvbnN0IG5leHRSb3cgPSB0aGlzLiNjcmVhdGVSb3cocG9pbnRlciwgcm93LmtleSwgcm93LmtleUlzSW5kZXgsIHZhbHVlLCByb3cubGV2ZWwpXG4gICAgcGFyZW50LnJlcGxhY2VDaGlsZChuZXh0Um93LmVsZW1lbnQsIHJvdy5lbGVtZW50KVxuXG4gICAgaWYgKG5leHRSb3cuaGFzQ2hpbGRyZW4gJiYgbmV4dFJvdy5leHBhbmRlZCkge1xuICAgICAgdGhpcy4jbWF0ZXJpYWxpemUobmV4dFJvdylcbiAgICB9XG4gICAgdGhpcy4jc3luY1RhaWwobmV4dFJvdylcblxuICAgIGlmIChyZXN0b3JlRm9jdXMpIHtcbiAgICAgIGNvbnN0IGZvY3VzUm93ID0gdGhpcy4jc2VsZWN0ZWQgIT09IG51bGwgPyB0aGlzLiNyb3dzLmdldCh0aGlzLiNzZWxlY3RlZCkgOiBuZXh0Um93XG4gICAgICBmb2N1c1Jvdz8uZWxlbWVudC5mb2N1cyh7IHByZXZlbnRTY3JvbGw6IHRydWUgfSlcbiAgICB9XG5cbiAgICBpZiAodGhpcy4jc2VhcmNoVGVybSkge1xuICAgICAgdGhpcy5zZWFyY2godGhpcy4jc2VhcmNoVGVybSwgZmFsc2UpXG4gICAgfVxuXG4gICAgdGhpcy4jc3luY1Rvb2xiYXIoKVxuICB9XG5cbiAgdXBkYXRlTGVhZlJvdyhwb2ludGVyOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBpZiAodGhpcy4jcm9vdCA9PT0gdW5kZWZpbmVkKSByZXR1cm5cbiAgICBjb25zdCByb3cgPSB0aGlzLiNyb3dzLmdldChwb2ludGVyKVxuICAgIGlmICghcm93KSB7XG4gICAgICBpZiAodGhpcy4jc2VhcmNoVGVybSkgdGhpcy5zZWFyY2godGhpcy4jc2VhcmNoVGVybSwgZmFsc2UpXG4gICAgICByZXR1cm5cbiAgICB9XG4gICAgY29uc3QgdmFsdWUgPSBnZXRBdCh0aGlzLiNyb290LCBwb2ludGVyKVxuICAgIGNvbnN0IG5leHRUeXBlID0ganNvblR5cGVPZih2YWx1ZSlcbiAgICBpZiAoaXNDb250YWluZXIodmFsdWUpIHx8IHJvdy50eXBlICE9PSBuZXh0VHlwZSB8fCBpc1VybChyb3cudmFsdWUpICE9PSBpc1VybCh2YWx1ZSkpIHtcbiAgICAgIHRoaXMucmVmcmVzaFJvdyhwb2ludGVyKVxuICAgICAgcmV0dXJuXG4gICAgfVxuXG4gICAgcm93LnZhbHVlID0gdmFsdWVcbiAgICByb3cudHlwZSA9IG5leHRUeXBlXG4gICAgY29uc3QgZGlzcGxheVR5cGUgPSBkaXNwbGF5VHlwZU9mKHZhbHVlKVxuICAgIGlmIChyb3cudmFsdWVXcmFwcGVyKSB7XG4gICAgICByb3cudmFsdWVXcmFwcGVyLmNsYXNzTmFtZSA9IGB2YWx1ZSAke2Rpc3BsYXlUeXBlfWBcbiAgICB9XG4gICAgaWYgKHJvdy52YWx1ZUVsZW1lbnQpIHtcbiAgICAgIHJvdy52YWx1ZUVsZW1lbnQudGV4dENvbnRlbnQgPSBmb3JtYXRWYWx1ZSh2YWx1ZSlcbiAgICB9XG4gICAgaWYgKHJvdy50eXBlRWxlbWVudCkge1xuICAgICAgcm93LnR5cGVFbGVtZW50LnRleHRDb250ZW50ID0gZGlzcGxheVR5cGVcbiAgICB9XG5cbiAgICBpZiAodGhpcy4jc2VhcmNoVGVybSkge1xuICAgICAgdGhpcy5zZWFyY2godGhpcy4jc2VhcmNoVGVybSwgZmFsc2UpXG4gICAgfVxuICB9XG5cbiAgc2V0U2VsZWN0aW9uKHBvaW50ZXI6IHN0cmluZyB8IG51bGwsIHsgZm9jdXMgPSBmYWxzZSwgZW1pdCA9IHRydWUgfSA9IHt9KTogdm9pZCB7XG4gICAgY29uc3QgbmV4dCA9IHBvaW50ZXIgIT09IG51bGwgJiYgdGhpcy4jcm93cy5oYXMocG9pbnRlcikgPyBwb2ludGVyIDogbnVsbFxuICAgIGlmICh0aGlzLiNzZWxlY3RlZCA9PT0gbmV4dCkge1xuICAgICAgaWYgKG5leHQgIT09IG51bGwpIHtcbiAgICAgICAgY29uc3Qgcm93ID0gdGhpcy4jcm93cy5nZXQobmV4dClcbiAgICAgICAgaWYgKHJvdykge1xuICAgICAgICAgIHRoaXMuI2FwcGx5U2VsZWN0aW9uQ2xhc3Nlcyhyb3csIHRydWUpXG4gICAgICAgICAgaWYgKGZvY3VzKSByb3cuZWxlbWVudC5mb2N1cyh7IHByZXZlbnRTY3JvbGw6IHRydWUgfSlcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgcmV0dXJuXG4gICAgfVxuXG4gICAgaWYgKHRoaXMuI3NlbGVjdGVkICE9PSBudWxsKSB7XG4gICAgICBjb25zdCBwcmV2aW91cyA9IHRoaXMuI3Jvd3MuZ2V0KHRoaXMuI3NlbGVjdGVkKVxuICAgICAgaWYgKHByZXZpb3VzKSB0aGlzLiNhcHBseVNlbGVjdGlvbkNsYXNzZXMocHJldmlvdXMsIGZhbHNlKVxuICAgIH1cblxuICAgIHRoaXMuI3NlbGVjdGVkID0gbmV4dFxuICAgIGlmIChuZXh0ICE9PSBudWxsKSB7XG4gICAgICBjb25zdCByb3cgPSB0aGlzLiNyb3dzLmdldChuZXh0KVxuICAgICAgaWYgKHJvdykge1xuICAgICAgICB0aGlzLiNhcHBseVNlbGVjdGlvbkNsYXNzZXMocm93LCB0cnVlKVxuICAgICAgICBpZiAoZm9jdXMpIHJvdy5lbGVtZW50LmZvY3VzKHsgcHJldmVudFNjcm9sbDogdHJ1ZSB9KVxuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChlbWl0KSB0aGlzLiNjYWxsYmFja3Mub25TZWxlY3QobmV4dClcbiAgfVxuXG4gIGdldCBzZWxlY3Rpb24oKTogc3RyaW5nIHwgbnVsbCB7XG4gICAgcmV0dXJuIHRoaXMuI3NlbGVjdGVkXG4gIH1cblxuICBiZWdpbkVkaXRWYWx1ZShwb2ludGVyOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBpZiAodGhpcy4jb3B0aW9ucy5yZWFkb25seSkgcmV0dXJuXG4gICAgY29uc3Qgcm93ID0gdGhpcy4jcm93cy5nZXQocG9pbnRlcilcbiAgICBpZiAoIXJvdyB8fCByb3cuaGFzQ2hpbGRyZW4gfHwgIXJvdy52YWx1ZUVsZW1lbnQpIHJldHVyblxuXG4gICAgdGhpcy5zZXRTZWxlY3Rpb24ocG9pbnRlciwgeyBmb2N1czogZmFsc2UgfSlcblxuICAgIGlmIChyb3cudHlwZSA9PT0gXCJib29sZWFuXCIpIHtcbiAgICAgIHRoaXMuI2NhbGxiYWNrcy5vbkNvbW1pdFZhbHVlKHBvaW50ZXIsICEocm93LnZhbHVlIGFzIGJvb2xlYW4pKVxuICAgICAgcmV0dXJuXG4gICAgfVxuICAgIGlmIChyb3cudHlwZSA9PT0gXCJudWxsXCIpIHtcbiAgICAgIHRoaXMuI29wZW5UeXBlTWVudShyb3csIHJvdy52YWx1ZUVsZW1lbnQpXG4gICAgICByZXR1cm5cbiAgICB9XG5cbiAgICB0aGlzLiNjYW5jZWxFZGl0KClcblxuICAgIGNvbnN0IG11bHRpbGluZSA9IHJvdy50eXBlID09PSBcInN0cmluZ1wiXG4gICAgY29uc3QgaW5wdXQgPSB0aGlzLiNjcmVhdGVJbnB1dChcInZhbHVlXCIsIFN0cmluZyhyb3cudmFsdWUpLCBgRWRpdCB2YWx1ZSBhdCAke3BvaW50ZXIgfHwgXCJyb290XCJ9YCwgbXVsdGlsaW5lKVxuICAgIHJvdy52YWx1ZUVsZW1lbnQuc3R5bGUuZGlzcGxheSA9IFwibm9uZVwiXG4gICAgcm93LnZhbHVlRWxlbWVudC5hZnRlcihpbnB1dClcbiAgICByb3cuZWxlbWVudC5jbGFzc0xpc3QuYWRkKFwiZWRpdGluZ1wiKVxuXG4gICAgdGhpcy4jZWRpdGluZyA9IHtcbiAgICAgIHJvdyxcbiAgICAgIGlucHV0LFxuICAgICAgbW9kZTogXCJ2YWx1ZVwiLFxuICAgICAgb3JpZ2luYWw6IHJvdy52YWx1ZUVsZW1lbnQsXG4gICAgICBzZXR0bGVkOiBmYWxzZSxcbiAgICAgIGVycm9yOiBudWxsLFxuICAgIH1cblxuICAgIGlucHV0LmFkZEV2ZW50TGlzdGVuZXIoXCJrZXlkb3duXCIsIHRoaXMuI2hhbmRsZUVkaXRLZXlEb3duKVxuICAgIGlucHV0LmFkZEV2ZW50TGlzdGVuZXIoXCJibHVyXCIsIHRoaXMuI2hhbmRsZUVkaXRCbHVyKVxuICAgIGlucHV0LmFkZEV2ZW50TGlzdGVuZXIoXCJpbnB1dFwiLCB0aGlzLiNoYW5kbGVFZGl0SW5wdXQpXG4gICAgdGhpcy4jYWRqdXN0SW5wdXRTaXplKGlucHV0KVxuICAgIGlucHV0LmZvY3VzKClcbiAgICBpZiAoaW5wdXQgaW5zdGFuY2VvZiBIVE1MVGV4dEFyZWFFbGVtZW50ICYmIGlucHV0LnZhbHVlLmxlbmd0aCA+IDgwKSB7XG4gICAgICBpbnB1dC5zZXRTZWxlY3Rpb25SYW5nZShpbnB1dC52YWx1ZS5sZW5ndGgsIGlucHV0LnZhbHVlLmxlbmd0aClcbiAgICB9IGVsc2Uge1xuICAgICAgaW5wdXQuc2VsZWN0KClcbiAgICB9XG4gIH1cblxuICBiZWdpbkVkaXRLZXkocG9pbnRlcjogc3RyaW5nKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuI29wdGlvbnMucmVhZG9ubHkpIHJldHVyblxuICAgIGNvbnN0IHJvdyA9IHRoaXMuI3Jvd3MuZ2V0KHBvaW50ZXIpXG4gICAgaWYgKCFyb3cgfHwgcm93LmtleSA9PT0gbnVsbCB8fCByb3cua2V5SXNJbmRleCB8fCAhcm93LmtleUVsZW1lbnQpIHJldHVyblxuXG4gICAgdGhpcy5zZXRTZWxlY3Rpb24ocG9pbnRlciwgeyBmb2N1czogZmFsc2UgfSlcbiAgICB0aGlzLiNjYW5jZWxFZGl0KClcblxuICAgIGNvbnN0IGlucHV0ID0gdGhpcy4jY3JlYXRlSW5wdXQoXCJrZXlcIiwgcm93LmtleSwgYFJlbmFtZSBwcm9wZXJ0eSAke3Jvdy5rZXl9YClcbiAgICByb3cua2V5RWxlbWVudC5zdHlsZS5kaXNwbGF5ID0gXCJub25lXCJcbiAgICByb3cua2V5RWxlbWVudC5hZnRlcihpbnB1dClcbiAgICByb3cuZWxlbWVudC5jbGFzc0xpc3QuYWRkKFwiZWRpdGluZ1wiKVxuXG4gICAgdGhpcy4jZWRpdGluZyA9IHtcbiAgICAgIHJvdyxcbiAgICAgIGlucHV0LFxuICAgICAgbW9kZTogXCJrZXlcIixcbiAgICAgIG9yaWdpbmFsOiByb3cua2V5RWxlbWVudCxcbiAgICAgIHNldHRsZWQ6IGZhbHNlLFxuICAgICAgZXJyb3I6IG51bGwsXG4gICAgfVxuXG4gICAgaW5wdXQuYWRkRXZlbnRMaXN0ZW5lcihcImtleWRvd25cIiwgdGhpcy4jaGFuZGxlRWRpdEtleURvd24pXG4gICAgaW5wdXQuYWRkRXZlbnRMaXN0ZW5lcihcImJsdXJcIiwgdGhpcy4jaGFuZGxlRWRpdEJsdXIpXG4gICAgaW5wdXQuYWRkRXZlbnRMaXN0ZW5lcihcImlucHV0XCIsIHRoaXMuI2hhbmRsZUVkaXRJbnB1dClcbiAgICB0aGlzLiNhZGp1c3RJbnB1dFNpemUoaW5wdXQpXG4gICAgaW5wdXQuZm9jdXMoKVxuICAgIGlucHV0LnNlbGVjdCgpXG4gIH1cblxuICBleHBhbmRUbyhwb2ludGVyOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLiNleHBhbmRUbyhwb2ludGVyKVxuICB9XG5cbiAgcmVzZXRFeHBhbnNpb24oKTogdm9pZCB7XG4gICAgdGhpcy4jZXhwbGljaXRFeHBhbmRlZC5jbGVhcigpXG4gIH1cblxuICBzZWFyY2godGVybTogc3RyaW5nLCBzY3JvbGwgPSB0cnVlKTogdm9pZCB7XG4gICAgdGhpcy4jc2VhcmNoVGVybSA9IHRlcm0udHJpbSgpXG4gICAgdGhpcy4jdG9vbGJhcj8uc2V0U2VhcmNoVGVybSh0ZXJtKVxuICAgIHRoaXMuI2NsZWFySGlnaGxpZ2h0cygpXG5cbiAgICBpZiAoIXRoaXMuI3NlYXJjaFRlcm0pIHtcbiAgICAgIHRoaXMuI3NlYXJjaE1hdGNoZXMgPSBbXVxuICAgICAgdGhpcy4jY3VycmVudE1hdGNoID0gLTFcbiAgICAgIHRoaXMuI3Rvb2xiYXI/LnNldFNlYXJjaFRlcm0oXCJcIilcbiAgICAgIHRoaXMuI3Rvb2xiYXI/LnNldFNlYXJjaEluZm8oeyBjdXJyZW50OiAtMSwgdG90YWw6IDAgfSlcbiAgICAgIHJldHVyblxuICAgIH1cblxuICAgIGlmICh0aGlzLiNyb290ID09PSB1bmRlZmluZWQpIHJldHVyblxuXG4gICAgY29uc3QgbWF0Y2hlcyA9IHRoaXMuI2NvbGxlY3RNYXRjaGVzKHRoaXMuI3Jvb3QsIHRoaXMuI3NlYXJjaFRlcm0pXG4gICAgdGhpcy4jc2VhcmNoTWF0Y2hlcyA9IG1hdGNoZXNcblxuICAgIGZvciAoY29uc3QgbWF0Y2ggb2YgbWF0Y2hlcykge1xuICAgICAgdGhpcy4jZXhwYW5kVG8obWF0Y2gucG9pbnRlcilcbiAgICAgIHRoaXMuI2hpZ2hsaWdodE1hdGNoKG1hdGNoKVxuICAgIH1cblxuICAgIHRoaXMuI2N1cnJlbnRNYXRjaCA9IC0xXG4gICAgdGhpcy4jdXBkYXRlQ3VycmVudE1hdGNoKHNjcm9sbClcbiAgICB0aGlzLiN0b29sYmFyPy5zZXRTZWFyY2hJbmZvKHsgY3VycmVudDogdGhpcy4jY3VycmVudE1hdGNoLCB0b3RhbDogbWF0Y2hlcy5sZW5ndGggfSlcbiAgfVxuXG4gIG5hdmlnYXRlU2VhcmNoKGRpcmVjdGlvbjogMSB8IC0xKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuI3NlYXJjaE1hdGNoZXMubGVuZ3RoID09PSAwKSByZXR1cm5cbiAgICBpZiAodGhpcy4jY3VycmVudE1hdGNoIDwgMCkge1xuICAgICAgdGhpcy4jY3VycmVudE1hdGNoID0gZGlyZWN0aW9uID4gMCA/IDAgOiB0aGlzLiNzZWFyY2hNYXRjaGVzLmxlbmd0aCAtIDFcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy4jY3VycmVudE1hdGNoID0gKHRoaXMuI2N1cnJlbnRNYXRjaCArIGRpcmVjdGlvbiArIHRoaXMuI3NlYXJjaE1hdGNoZXMubGVuZ3RoKSAlIHRoaXMuI3NlYXJjaE1hdGNoZXMubGVuZ3RoXG4gICAgfVxuICAgIHRoaXMuI3VwZGF0ZUN1cnJlbnRNYXRjaCh0cnVlKVxuICAgIHRoaXMuI3Rvb2xiYXI/LnNldFNlYXJjaEluZm8oe1xuICAgICAgY3VycmVudDogdGhpcy4jY3VycmVudE1hdGNoLFxuICAgICAgdG90YWw6IHRoaXMuI3NlYXJjaE1hdGNoZXMubGVuZ3RoLFxuICAgIH0pXG4gIH1cblxuICBkZXN0cm95KCk6IHZvaWQge1xuICAgIHRoaXMuI2NhbmNlbEVkaXQoKVxuICAgIHRoaXMuI2Nsb3NlTWVudSgpXG4gIH1cblxuICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gIC8vIE9wdGlvbnMsIHRvb2xiYXIgYW5kIGNsYXNzZXNcbiAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG4gICNhcHBseU9wdGlvbnMoKTogdm9pZCB7XG4gICAgY29uc3Qgb3B0aW9ucyA9IHRoaXMuI29wdGlvbnNcbiAgICB0aGlzLiNjb250YWluZXIuY2xhc3NMaXN0LnRvZ2dsZShcInNob3ctc2l6ZVwiLCBvcHRpb25zLnNob3dTaXplKVxuICAgIHRoaXMuI2NvbnRhaW5lci5jbGFzc0xpc3QudG9nZ2xlKFwic2hvdy1kYXRhLXR5cGVzXCIsIG9wdGlvbnMuc2hvd0RhdGFUeXBlcylcbiAgICB0aGlzLiNjb250YWluZXIuY2xhc3NMaXN0LnRvZ2dsZShcInNob3ctY29weVwiLCBvcHRpb25zLnNob3dDb3B5KVxuICAgIHRoaXMuI2NvbnRhaW5lci5jbGFzc0xpc3QudG9nZ2xlKFwic2hvdy1saW5rXCIsIG9wdGlvbnMuc2hvd0xpbmspXG4gICAgdGhpcy4jY29udGFpbmVyLmNsYXNzTGlzdC50b2dnbGUoXCJzaG93LWxpbmUtYnJlYWtzXCIsIG9wdGlvbnMuc2hvd0xpbmVCcmVha3MpXG4gICAgdGhpcy4jY29udGFpbmVyLmNsYXNzTGlzdC50b2dnbGUoXCJoaWRlLWluZGVudC1ndWlkZXNcIiwgIW9wdGlvbnMuc2hvd0luZGVudEd1aWRlcylcbiAgICB0aGlzLiNjb250YWluZXIuY2xhc3NMaXN0LnRvZ2dsZShcInJlYWRvbmx5XCIsIG9wdGlvbnMucmVhZG9ubHkpXG4gICAgdGhpcy4jY29udGFpbmVyLmNsYXNzTGlzdC5yZW1vdmUoXCJleHBhbmQtaWNvbi1hcnJvd1wiLCBcImV4cGFuZC1pY29uLXNxdWFyZVwiLCBcImV4cGFuZC1pY29uLWNpcmNsZVwiKVxuICAgIHRoaXMuI2NvbnRhaW5lci5jbGFzc0xpc3QuYWRkKGBleHBhbmQtaWNvbi0ke29wdGlvbnMuZXhwYW5kSWNvblR5cGV9YClcbiAgICB0aGlzLiNjb250YWluZXIuc3R5bGUuc2V0UHJvcGVydHkoXCItLWluZGVudC1zdGVwXCIsIGAke01hdGgubWF4KDAsIG9wdGlvbnMuaW5kZW50KSAqIDV9cHhgKVxuXG4gICAgaWYgKG9wdGlvbnMucmVhZG9ubHkpIHtcbiAgICAgIHRoaXMuI2NhbmNlbEVkaXQoKVxuICAgICAgdGhpcy4jY2xvc2VNZW51KClcbiAgICB9XG5cbiAgICB0aGlzLiNzeW5jVG9vbGJhcigpXG4gIH1cblxuICAjc3luY1Rvb2xiYXIoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLiNvcHRpb25zLnNob3dUb29sYmFyKSB7XG4gICAgICB0aGlzLiNjbG9zZU1lbnUoKVxuICAgICAgaWYgKHRoaXMuI3Rvb2xiYXIpIHtcbiAgICAgICAgdGhpcy4jdG9vbGJhci5lbGVtZW50LnJlbW92ZSgpXG4gICAgICAgIHRoaXMuI3Rvb2xiYXIgPSBudWxsXG4gICAgICB9XG4gICAgICByZXR1cm5cbiAgICB9XG5cbiAgICBpZiAoIXRoaXMuI3Rvb2xiYXIpIHtcbiAgICAgIHRoaXMuI3Rvb2xiYXIgPSBuZXcgVG9vbGJhcihcbiAgICAgICAge1xuICAgICAgICAgIGluZGVudDogdGhpcy4jb3B0aW9ucy5pbmRlbnQsXG4gICAgICAgICAgZXhwYW5kZWQ6IHRoaXMuI251bWVyaWNFeHBhbmRlZCgpLFxuICAgICAgICAgIHNob3dEZXRhaWxzOiB0aGlzLiNvcHRpb25zLnNob3dEYXRhVHlwZXMgfHwgdGhpcy4jb3B0aW9ucy5zaG93U2l6ZSxcbiAgICAgICAgICBjYW5VbmRvOiB0aGlzLiNjYW5VbmRvLFxuICAgICAgICAgIGNhblJlZG86IHRoaXMuI2NhblJlZG8sXG4gICAgICAgICAgcmVhZG9ubHk6IHRoaXMuI29wdGlvbnMucmVhZG9ubHksXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBvblVuZG86IHRoaXMuI2NhbGxiYWNrcy5vblVuZG8sXG4gICAgICAgICAgb25SZWRvOiB0aGlzLiNjYWxsYmFja3Mub25SZWRvLFxuICAgICAgICAgIG9uUmVzZXQ6IHRoaXMuI2NhbGxiYWNrcy5vblJlc2V0LFxuICAgICAgICAgIG9uRXhwYW5kZWRDaGFuZ2U6IHRoaXMuI2NhbGxiYWNrcy5vbkV4cGFuZGVkQ2hhbmdlLFxuICAgICAgICAgIG9uSW5kZW50Q2hhbmdlOiB0aGlzLiNjYWxsYmFja3Mub25JbmRlbnRDaGFuZ2UsXG4gICAgICAgICAgb25TaG93RGV0YWlsc0NoYW5nZTogdGhpcy4jY2FsbGJhY2tzLm9uU2hvd0RldGFpbHNDaGFuZ2UsXG4gICAgICAgICAgb25TZWFyY2g6ICh0ZXJtKSA9PiB0aGlzLnNlYXJjaCh0ZXJtKSxcbiAgICAgICAgICBvbk5hdmlnYXRlOiAoZGlyZWN0aW9uKSA9PiB0aGlzLm5hdmlnYXRlU2VhcmNoKGRpcmVjdGlvbiksXG4gICAgICAgIH1cbiAgICAgIClcbiAgICAgIHRoaXMuI2NvbnRhaW5lci5pbnNlcnRCZWZvcmUodGhpcy4jdG9vbGJhci5lbGVtZW50LCB0aGlzLiNjb250ZW50KVxuICAgIH1cblxuICAgIHRoaXMuI3Rvb2xiYXIuc2V0U3RhdGUoe1xuICAgICAgaW5kZW50OiB0aGlzLiNvcHRpb25zLmluZGVudCxcbiAgICAgIGV4cGFuZGVkOiB0aGlzLiNudW1lcmljRXhwYW5kZWQoKSxcbiAgICAgIHNob3dEZXRhaWxzOiB0aGlzLiNvcHRpb25zLnNob3dEYXRhVHlwZXMgfHwgdGhpcy4jb3B0aW9ucy5zaG93U2l6ZSxcbiAgICAgIGNhblVuZG86IHRoaXMuI2NhblVuZG8sXG4gICAgICBjYW5SZWRvOiB0aGlzLiNjYW5SZWRvLFxuICAgICAgcmVhZG9ubHk6IHRoaXMuI29wdGlvbnMucmVhZG9ubHksXG4gICAgfSlcbiAgICB0aGlzLiN0b29sYmFyLnNldFNlYXJjaFRlcm0odGhpcy4jc2VhcmNoVGVybSlcbiAgICB0aGlzLiN0b29sYmFyLnNldFNlYXJjaEluZm8oe1xuICAgICAgY3VycmVudDogdGhpcy4jY3VycmVudE1hdGNoLFxuICAgICAgdG90YWw6IHRoaXMuI3NlYXJjaE1hdGNoZXMubGVuZ3RoLFxuICAgIH0pXG4gIH1cblxuICAjbnVtZXJpY0V4cGFuZGVkKCk6IG51bWJlciB7XG4gICAgaWYgKHR5cGVvZiB0aGlzLiNvcHRpb25zLmV4cGFuZGVkID09PSBcIm51bWJlclwiKSByZXR1cm4gdGhpcy4jb3B0aW9ucy5leHBhbmRlZFxuICAgIHJldHVybiB0aGlzLiNvcHRpb25zLmV4cGFuZGVkID8gdGhpcy4jbWF4TGV2ZWwoKSA6IDBcbiAgfVxuXG4gICNtYXhMZXZlbCgpOiBudW1iZXIge1xuICAgIGxldCBtYXhpbXVtID0gMFxuICAgIGZvciAoY29uc3Qgcm93IG9mIHRoaXMuI3Jvd3MudmFsdWVzKCkpIHtcbiAgICAgIG1heGltdW0gPSBNYXRoLm1heChtYXhpbXVtLCByb3cubGV2ZWwpXG4gICAgfVxuICAgIHJldHVybiBtYXhpbXVtXG4gIH1cblxuICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gIC8vIFJvdyBjcmVhdGlvbiBhbmQgbGF6eSBtYXRlcmlhbGl6YXRpb25cbiAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG4gICNjcmVhdGVSb3cocG9pbnRlcjogc3RyaW5nLCBrZXk6IHN0cmluZyB8IG51bGwsIGtleUlzSW5kZXg6IGJvb2xlYW4sIHZhbHVlOiBKc29uVmFsdWUsIGxldmVsOiBudW1iZXIpOiBSb3dWaWV3IHtcbiAgICBjb25zdCBoYXNDaGlsZHJlbiA9IGlzQ29udGFpbmVyKHZhbHVlKVxuICAgIGNvbnN0IGNoaWxkQ291bnQgPSBoYXNDaGlsZHJlbiA/IChBcnJheS5pc0FycmF5KHZhbHVlKSA/IHZhbHVlLmxlbmd0aCA6IE9iamVjdC5rZXlzKHZhbHVlKS5sZW5ndGgpIDogMFxuICAgIGNvbnN0IGlzRW1wdHkgPSBoYXNDaGlsZHJlbiAmJiBjaGlsZENvdW50ID09PSAwXG4gICAgY29uc3QgZXhwYW5kZWQgPSB0aGlzLiNpc0V4cGFuZGVkKHBvaW50ZXIsIGxldmVsLCBoYXNDaGlsZHJlbiwgaXNFbXB0eSlcblxuICAgIGNvbnN0IHJvdyA9IGNyZWF0ZVJvdyh7XG4gICAgICBwb2ludGVyLFxuICAgICAga2V5LFxuICAgICAga2V5SXNJbmRleCxcbiAgICAgIHZhbHVlLFxuICAgICAgbGV2ZWwsXG4gICAgICBleHBhbmRlZCxcbiAgICAgIGNoaWxkQ291bnQsXG4gICAgfSlcbiAgICB0aGlzLiNyb3dzLnNldChwb2ludGVyLCByb3cpXG4gICAgcmV0dXJuIHJvd1xuICB9XG5cbiAgI2lzRXhwYW5kZWQocG9pbnRlcjogc3RyaW5nLCBsZXZlbDogbnVtYmVyLCBoYXNDaGlsZHJlbjogYm9vbGVhbiwgaXNFbXB0eTogYm9vbGVhbik6IGJvb2xlYW4ge1xuICAgIGlmICghaGFzQ2hpbGRyZW4pIHJldHVybiBmYWxzZVxuICAgIGNvbnN0IGV4cGxpY2l0ID0gdGhpcy4jZXhwbGljaXRFeHBhbmRlZC5nZXQocG9pbnRlcilcbiAgICBpZiAoZXhwbGljaXQgIT09IHVuZGVmaW5lZCkgcmV0dXJuIGV4cGxpY2l0XG4gICAgaWYgKGlzRW1wdHkgJiYgIXRoaXMuI29wdGlvbnMuZXhwYW5kRW1wdHkpIHJldHVybiBmYWxzZVxuICAgIHJldHVybiAoXG4gICAgICB0aGlzLiNvcHRpb25zLmV4cGFuZGVkID09PSB0cnVlIHx8ICh0eXBlb2YgdGhpcy4jb3B0aW9ucy5leHBhbmRlZCA9PT0gXCJudW1iZXJcIiAmJiBsZXZlbCA8IHRoaXMuI29wdGlvbnMuZXhwYW5kZWQpXG4gICAgKVxuICB9XG5cbiAgI21hdGVyaWFsaXplKHJvdzogUm93Vmlldyk6IHZvaWQge1xuICAgIGlmICghcm93Lmhhc0NoaWxkcmVuIHx8IHJvdy5tYXRlcmlhbGl6ZWQpIHJldHVyblxuICAgIHJvdy5tYXRlcmlhbGl6ZWQgPSB0cnVlXG4gICAgdGhpcy4jYXBwZW5kQ2hpbGRyZW4ocm93LCB0aGlzLiNjaHVua1NpemUoKSlcbiAgfVxuXG4gICNhcHBlbmRDaGlsZHJlbihyb3c6IFJvd1ZpZXcsIGNvdW50OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoIXJvdy5oYXNDaGlsZHJlbikgcmV0dXJuXG4gICAgY29uc3QgY29udGFpbmVyID0gcm93LnZhbHVlXG4gICAgaWYgKCFpc0NvbnRhaW5lcihjb250YWluZXIpKSByZXR1cm5cbiAgICBpZiAoIXJvdy5lbnRyeUtleXMpIHtcbiAgICAgIHJvdy5lbnRyeUtleXMgPSBBcnJheS5pc0FycmF5KGNvbnRhaW5lcikgPyBjb250YWluZXIubWFwKChfLCBpbmRleCkgPT4gU3RyaW5nKGluZGV4KSkgOiBPYmplY3Qua2V5cyhjb250YWluZXIpXG4gICAgfVxuXG4gICAgY29uc3QgbGltaXQgPSBNYXRoLm1pbihyb3cuZW50cnlLZXlzLmxlbmd0aCwgcm93LnJlbmRlcmVkQ2hpbGRyZW4gKyBNYXRoLm1heCgxLCBjb3VudCkpXG4gICAgZm9yIChsZXQgaW5kZXggPSByb3cucmVuZGVyZWRDaGlsZHJlbjsgaW5kZXggPCBsaW1pdDsgaW5kZXggKz0gMSkge1xuICAgICAgY29uc3Qga2V5ID0gcm93LmVudHJ5S2V5c1tpbmRleF1cbiAgICAgIGNvbnN0IHZhbHVlID0gQXJyYXkuaXNBcnJheShjb250YWluZXIpID8gKGNvbnRhaW5lcltOdW1iZXIoa2V5KV0gYXMgSnNvblZhbHVlKSA6IChjb250YWluZXJba2V5XSBhcyBKc29uVmFsdWUpXG4gICAgICBjb25zdCBjaGlsZCA9IHRoaXMuI2NyZWF0ZVJvdyhjaGlsZFBvaW50ZXIocm93LnBvaW50ZXIsIGtleSksIGtleSwgQXJyYXkuaXNBcnJheShjb250YWluZXIpLCB2YWx1ZSwgcm93LmxldmVsICsgMSlcbiAgICAgIHJvdy5jaGlsZHJlbi5wdXNoKGNoaWxkKVxuICAgICAgdGhpcy4jaW5zZXJ0Q2hpbGQocm93LCBjaGlsZC5lbGVtZW50KVxuICAgICAgaWYgKGNoaWxkLmhhc0NoaWxkcmVuICYmIGNoaWxkLmV4cGFuZGVkKSB7XG4gICAgICAgIHRoaXMuI21hdGVyaWFsaXplKGNoaWxkKVxuICAgICAgfVxuICAgIH1cblxuICAgIHJvdy5yZW5kZXJlZENoaWxkcmVuID0gbGltaXRcbiAgICB0aGlzLiNzeW5jVGFpbChyb3cpXG4gIH1cblxuICAjaW5zZXJ0Q2hpbGQocm93OiBSb3dWaWV3LCBlbGVtZW50OiBIVE1MRWxlbWVudCk6IHZvaWQge1xuICAgIHJvdy5jaGlsZHJlbkNvbnRhaW5lci5pbnNlcnRCZWZvcmUoZWxlbWVudCwgcm93LmxvYWRNb3JlKVxuICB9XG5cbiAgI3N5bmNUYWlsKHJvdzogUm93Vmlldyk6IHZvaWQge1xuICAgIGNvbnN0IHRvdGFsID0gcm93LmVudHJ5S2V5cz8ubGVuZ3RoID8/IHJvdy5jaGlsZENvdW50XG4gICAgY29uc3QgcmVtYWluaW5nID0gdG90YWwgLSByb3cucmVuZGVyZWRDaGlsZHJlblxuXG4gICAgaWYgKHJvdy5leHBhbmRlZCAmJiByb3cuaGFzQ2hpbGRyZW4gJiYgcmVtYWluaW5nID4gMCkge1xuICAgICAgaWYgKCFyb3cubG9hZE1vcmUpIHtcbiAgICAgICAgcm93LmxvYWRNb3JlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImRpdlwiKVxuICAgICAgICByb3cubG9hZE1vcmUuY2xhc3NOYW1lID0gXCJsb2FkLW1vcmVcIlxuICAgICAgICBjb25zdCBidXR0b24gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiYnV0dG9uXCIpXG4gICAgICAgIGJ1dHRvbi50eXBlID0gXCJidXR0b25cIlxuICAgICAgICBidXR0b24uY2xhc3NOYW1lID0gXCJsb2FkLW1vcmUtYnV0dG9uXCJcbiAgICAgICAgYnV0dG9uLmFkZEV2ZW50TGlzdGVuZXIoXCJjbGlja1wiLCAoZXZlbnQpID0+IHtcbiAgICAgICAgICBldmVudC5zdG9wUHJvcGFnYXRpb24oKVxuICAgICAgICAgIHRoaXMuI2FwcGVuZENoaWxkcmVuKHJvdywgdGhpcy4jY2h1bmtTaXplKCkpXG4gICAgICAgIH0pXG4gICAgICAgIHJvdy5sb2FkTW9yZS5hcHBlbmRDaGlsZChidXR0b24pXG4gICAgICB9XG4gICAgICBjb25zdCBidXR0b24gPSByb3cubG9hZE1vcmUucXVlcnlTZWxlY3RvcihcImJ1dHRvblwiKVxuICAgICAgaWYgKGJ1dHRvbikge1xuICAgICAgICBidXR0b24udGV4dENvbnRlbnQgPSBgU2hvdyAke01hdGgubWluKHRoaXMuI2NodW5rU2l6ZSgpLCByZW1haW5pbmcpfSBtb3JlIG9mICR7dG90YWx9YFxuICAgICAgfVxuICAgICAgcm93LmNoaWxkcmVuQ29udGFpbmVyLmFwcGVuZENoaWxkKHJvdy5sb2FkTW9yZSlcbiAgICB9IGVsc2UgaWYgKHJvdy5sb2FkTW9yZSkge1xuICAgICAgcm93LmxvYWRNb3JlLnJlbW92ZSgpXG4gICAgICByb3cubG9hZE1vcmUgPSBudWxsXG4gICAgfVxuXG4gICAgaWYgKHJvdy5leHBhbmRlZCAmJiByb3cuaGFzQ2hpbGRyZW4pIHtcbiAgICAgIGlmICghcm93LnJvd0Nsb3NpbmcpIHtcbiAgICAgICAgcm93LnJvd0Nsb3NpbmcgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwic3BhblwiKVxuICAgICAgICByb3cucm93Q2xvc2luZy5jbGFzc05hbWUgPSBcImNsb3NpbmctcGFyZW50aGVzaXNcIlxuICAgICAgICByb3cucm93Q2xvc2luZy5kYXRhc2V0LnJvbGUgPSBcInJvdy1jbG9zaW5nXCJcbiAgICAgIH1cbiAgICAgIHJvdy5yb3dDbG9zaW5nLnRleHRDb250ZW50ID0gcm93LnR5cGUgPT09IFwiYXJyYXlcIiA/IFwiXVwiIDogXCJ9XCJcbiAgICAgIHJvdy5lbGVtZW50LmFwcGVuZENoaWxkKHJvdy5yb3dDbG9zaW5nKVxuICAgIH0gZWxzZSBpZiAocm93LnJvd0Nsb3NpbmcpIHtcbiAgICAgIHJvdy5yb3dDbG9zaW5nLnJlbW92ZSgpXG4gICAgICByb3cucm93Q2xvc2luZyA9IG51bGxcbiAgICB9XG4gIH1cblxuICAjY2h1bmtTaXplKCk6IG51bWJlciB7XG4gICAgcmV0dXJuIE1hdGgubWF4KDEsIE1hdGguZmxvb3IodGhpcy4jb3B0aW9ucy5hcnJheUNodW5rU2l6ZSkpXG4gIH1cblxuICAjcmVtb3ZlRGVzY2VuZGFudHMocm93OiBSb3dWaWV3KTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBjaGlsZCBvZiByb3cuY2hpbGRyZW4pIHtcbiAgICAgIHRoaXMuI3JlbW92ZURlc2NlbmRhbnRzKGNoaWxkKVxuICAgICAgdGhpcy4jcm93cy5kZWxldGUoY2hpbGQucG9pbnRlcilcbiAgICB9XG4gICAgcm93LmNoaWxkcmVuID0gW11cbiAgfVxuXG4gIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgLy8gRXhwYW5kIC8gY29sbGFwc2VcbiAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG4gICN0b2dnbGUocm93OiBSb3dWaWV3LCBkZWVwID0gZmFsc2UpOiB2b2lkIHtcbiAgICBpZiAoIXJvdy5oYXNDaGlsZHJlbikgcmV0dXJuXG4gICAgY29uc3QgbmV4dCA9ICFyb3cuZXhwYW5kZWRcbiAgICBpZiAoZGVlcCkge1xuICAgICAgdGhpcy4jc2V0RXhwYW5kZWREZWVwKHJvdywgbmV4dClcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy4jZXhwbGljaXRFeHBhbmRlZC5zZXQocm93LnBvaW50ZXIsIG5leHQpXG4gICAgICB0aGlzLiNhcHBseUV4cGFuZGVkKHJvdywgbmV4dCwgdHJ1ZSlcbiAgICB9XG4gIH1cblxuICAjYXBwbHlFeHBhbmRlZChyb3c6IFJvd1ZpZXcsIGV4cGFuZGVkOiBib29sZWFuLCBlbWl0OiBib29sZWFuKTogdm9pZCB7XG4gICAgcm93LmV4cGFuZGVkID0gZXhwYW5kZWRcbiAgICByb3cuZWxlbWVudC5jbGFzc0xpc3QudG9nZ2xlKFwiZXhwYW5kZWRcIiwgZXhwYW5kZWQpXG4gICAgcm93LmVsZW1lbnQuc2V0QXR0cmlidXRlKFwiYXJpYS1leHBhbmRlZFwiLCBTdHJpbmcoZXhwYW5kZWQpKVxuICAgIGNvbnN0IGljb25XcmFwcGVyID0gcm93LmV4cGFuZEljb24/LnBhcmVudEVsZW1lbnRcbiAgICBpZiAoaWNvbldyYXBwZXIpIHtcbiAgICAgIGljb25XcmFwcGVyLnRpdGxlID0gZXhwYW5kZWQgPyBcIkNvbGxhcHNlIChTaGlmdCtDbGljayB0byBjb2xsYXBzZSBhbGwpXCIgOiBcIkV4cGFuZCAoU2hpZnQrQ2xpY2sgdG8gZXhwYW5kIGFsbClcIlxuICAgIH1cbiAgICBpZiAoZXhwYW5kZWQpIHtcbiAgICAgIHRoaXMuI21hdGVyaWFsaXplKHJvdylcbiAgICB9XG4gICAgdGhpcy4jc3luY1RhaWwocm93KVxuICAgIGlmIChlbWl0KSB0aGlzLiNjYWxsYmFja3Mub25Ub2dnbGUocm93LnBvaW50ZXIsIGV4cGFuZGVkKVxuICB9XG5cbiAgI3NldEV4cGFuZGVkRGVlcChyb3c6IFJvd1ZpZXcsIGV4cGFuZGVkOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy4jZXhwbGljaXRFeHBhbmRlZC5zZXQocm93LnBvaW50ZXIsIGV4cGFuZGVkKVxuICAgIHRoaXMuI2FwcGx5RXhwYW5kZWQocm93LCBleHBhbmRlZCwgZmFsc2UpXG4gICAgZm9yIChjb25zdCBjaGlsZCBvZiBbLi4ucm93LmNoaWxkcmVuXSkge1xuICAgICAgaWYgKGNoaWxkLmhhc0NoaWxkcmVuKSB0aGlzLiNzZXRFeHBhbmRlZERlZXAoY2hpbGQsIGV4cGFuZGVkKVxuICAgIH1cbiAgfVxuXG4gICNleHBhbmRUbyhwb2ludGVyOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBsZXQgY3VycmVudCA9IFwiXCJcbiAgICBmb3IgKGNvbnN0IHNlZ21lbnQgb2YgcGFyc2VQb2ludGVyKHBvaW50ZXIpKSB7XG4gICAgICBjb25zdCByb3cgPSB0aGlzLiNyb3dzLmdldChjdXJyZW50KVxuICAgICAgaWYgKCFyb3cgfHwgIXJvdy5oYXNDaGlsZHJlbikgcmV0dXJuXG5cbiAgICAgIHRoaXMuI2V4cGxpY2l0RXhwYW5kZWQuc2V0KGN1cnJlbnQsIHRydWUpXG4gICAgICBpZiAoIXJvdy5leHBhbmRlZCkge1xuICAgICAgICB0aGlzLiNhcHBseUV4cGFuZGVkKHJvdywgdHJ1ZSwgZmFsc2UpXG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLiNtYXRlcmlhbGl6ZShyb3cpXG4gICAgICB9XG4gICAgICB0aGlzLiNlbnN1cmVDaGlsZFJlbmRlcmVkKHJvdywgc2VnbWVudClcbiAgICAgIGN1cnJlbnQgPSBjaGlsZFBvaW50ZXIoY3VycmVudCwgc2VnbWVudClcbiAgICB9XG4gIH1cblxuICAjZW5zdXJlQ2hpbGRSZW5kZXJlZChyb3c6IFJvd1ZpZXcsIHNlZ21lbnQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGlmICghcm93LmVudHJ5S2V5cykgdGhpcy4jbWF0ZXJpYWxpemUocm93KVxuICAgIGNvbnN0IGluZGV4ID0gcm93LmVudHJ5S2V5cz8uaW5kZXhPZihzZWdtZW50KSA/PyAtMVxuICAgIGlmIChpbmRleCA8IDApIHJldHVyblxuXG4gICAgd2hpbGUgKHJvdy5yZW5kZXJlZENoaWxkcmVuIDw9IGluZGV4KSB7XG4gICAgICBjb25zdCBiZWZvcmUgPSByb3cucmVuZGVyZWRDaGlsZHJlblxuICAgICAgdGhpcy4jYXBwZW5kQ2hpbGRyZW4ocm93LCB0aGlzLiNjaHVua1NpemUoKSlcbiAgICAgIGlmIChyb3cucmVuZGVyZWRDaGlsZHJlbiA9PT0gYmVmb3JlKSByZXR1cm5cbiAgICB9XG4gIH1cblxuICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gIC8vIFNlbGVjdGlvbiBhbmQga2V5Ym9hcmQgbmF2aWdhdGlvblxuICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbiAgI2FwcGx5U2VsZWN0aW9uQ2xhc3Nlcyhyb3c6IFJvd1ZpZXcsIHNlbGVjdGVkOiBib29sZWFuKTogdm9pZCB7XG4gICAgcm93LmVsZW1lbnQuY2xhc3NMaXN0LnRvZ2dsZShcInNlbGVjdGVkXCIsIHNlbGVjdGVkKVxuICAgIHJvdy5lbGVtZW50LnNldEF0dHJpYnV0ZShcImFyaWEtc2VsZWN0ZWRcIiwgU3RyaW5nKHNlbGVjdGVkKSlcbiAgICByb3cuZWxlbWVudC50YWJJbmRleCA9IHNlbGVjdGVkID8gMCA6IC0xXG4gIH1cblxuICAjdmlzaWJsZVJvd3MoKTogUm93Vmlld1tdIHtcbiAgICBjb25zdCByZXN1bHQ6IFJvd1ZpZXdbXSA9IFtdXG4gICAgY29uc3Qgcm9vdCA9IHRoaXMuI3Jvd3MuZ2V0KFwiXCIpXG4gICAgaWYgKCFyb290KSByZXR1cm4gcmVzdWx0XG4gICAgY29uc3Qgd2FsayA9IChyb3c6IFJvd1ZpZXcpOiB2b2lkID0+IHtcbiAgICAgIHJlc3VsdC5wdXNoKHJvdylcbiAgICAgIGlmIChyb3cuZXhwYW5kZWQpIHJvdy5jaGlsZHJlbi5mb3JFYWNoKHdhbGspXG4gICAgfVxuICAgIHdhbGsocm9vdClcbiAgICByZXR1cm4gcmVzdWx0XG4gIH1cblxuICAjbW92ZVNlbGVjdGlvbihkZWx0YTogbnVtYmVyLCBmcm9tOiBzdHJpbmcgfCBudWxsID0gdGhpcy4jc2VsZWN0ZWQpOiB2b2lkIHtcbiAgICBjb25zdCByb3dzID0gdGhpcy4jdmlzaWJsZVJvd3MoKVxuICAgIGlmIChyb3dzLmxlbmd0aCA9PT0gMCkgcmV0dXJuXG4gICAgY29uc3QgaW5kZXggPSByb3dzLmZpbmRJbmRleCgocm93KSA9PiByb3cucG9pbnRlciA9PT0gZnJvbSlcbiAgICBjb25zdCBuZXh0SW5kZXggPSBpbmRleCA9PT0gLTEgPyAwIDogTWF0aC5taW4oTWF0aC5tYXgoaW5kZXggKyBkZWx0YSwgMCksIHJvd3MubGVuZ3RoIC0gMSlcbiAgICB0aGlzLnNldFNlbGVjdGlvbihyb3dzW25leHRJbmRleF0ucG9pbnRlciwgeyBmb2N1czogdHJ1ZSB9KVxuICB9XG5cbiAgI2ZvY3VzUmVsYXRpdmUocG9pbnRlcjogc3RyaW5nLCBkZWx0YTogbnVtYmVyLCBzdGFydEVkaXRpbmc6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBjb25zdCByb3dzID0gdGhpcy4jdmlzaWJsZVJvd3MoKVxuICAgIGNvbnN0IGluZGV4ID0gcm93cy5maW5kSW5kZXgoKHJvdykgPT4gcm93LnBvaW50ZXIgPT09IHBvaW50ZXIpXG4gICAgaWYgKGluZGV4ID09PSAtMSkgcmV0dXJuXG4gICAgY29uc3QgbmV4dCA9IHJvd3NbaW5kZXggKyBkZWx0YV1cbiAgICBpZiAoIW5leHQpIHJldHVyblxuICAgIHRoaXMuc2V0U2VsZWN0aW9uKG5leHQucG9pbnRlciwgeyBmb2N1czogdHJ1ZSB9KVxuICAgIGlmIChzdGFydEVkaXRpbmcgJiYgIW5leHQuaGFzQ2hpbGRyZW4gJiYgKG5leHQudHlwZSA9PT0gXCJzdHJpbmdcIiB8fCBuZXh0LnR5cGUgPT09IFwibnVtYmVyXCIpKSB7XG4gICAgICB0aGlzLmJlZ2luRWRpdFZhbHVlKG5leHQucG9pbnRlcilcbiAgICB9XG4gIH1cblxuICAjaGFuZGxlRm9jdXNJbiA9IChldmVudDogRm9jdXNFdmVudCk6IHZvaWQgPT4ge1xuICAgIGlmICh0aGlzLiNlZGl0aW5nKSByZXR1cm5cbiAgICBjb25zdCB0YXJnZXQgPSBldmVudC50YXJnZXRcbiAgICBpZiAoISh0YXJnZXQgaW5zdGFuY2VvZiBFbGVtZW50KSkgcmV0dXJuXG4gICAgY29uc3Qgcm93RWxlbWVudCA9IHRhcmdldC5jbG9zZXN0PEhUTUxFbGVtZW50PihcIi5kYXRhLXJvd1wiKVxuICAgIGlmICghcm93RWxlbWVudCB8fCByb3dFbGVtZW50LmRhdGFzZXQucG9pbnRlciA9PT0gdW5kZWZpbmVkKSByZXR1cm5cbiAgICBpZiAodGhpcy4jbWVudSAmJiB0aGlzLiNtZW51LmNvbnRhaW5zKHRhcmdldCkpIHJldHVyblxuICAgIGNvbnN0IHBvaW50ZXIgPSByb3dFbGVtZW50LmRhdGFzZXQucG9pbnRlclxuICAgIGlmIChwb2ludGVyICE9PSB0aGlzLiNzZWxlY3RlZCkge1xuICAgICAgdGhpcy5zZXRTZWxlY3Rpb24ocG9pbnRlciwgeyBlbWl0OiB0cnVlIH0pXG4gICAgfVxuICB9XG5cbiAgI2hhbmRsZUtleURvd24gPSAoZXZlbnQ6IEtleWJvYXJkRXZlbnQpOiB2b2lkID0+IHtcbiAgICBpZiAodGhpcy4jZWRpdGluZykgcmV0dXJuXG4gICAgaWYgKGV2ZW50LmRlZmF1bHRQcmV2ZW50ZWQpIHJldHVyblxuXG4gICAgY29uc3QgdGFyZ2V0ID0gZXZlbnQudGFyZ2V0XG4gICAgaWYgKCEodGFyZ2V0IGluc3RhbmNlb2YgRWxlbWVudCkpIHJldHVyblxuICAgIGlmICh0YXJnZXQuY2xvc2VzdChcImlucHV0LCB0ZXh0YXJlYSwgYnV0dG9uLCBzZWxlY3QsIGFcIikpIHJldHVyblxuICAgIGlmICh0aGlzLiNtZW51Py5jb250YWlucyh0YXJnZXQpKSByZXR1cm5cblxuICAgIGNvbnN0IHJvd0VsZW1lbnQgPSB0YXJnZXQuY2xvc2VzdDxIVE1MRWxlbWVudD4oXCIuZGF0YS1yb3dcIilcbiAgICBpZiAoIXJvd0VsZW1lbnQgfHwgcm93RWxlbWVudC5kYXRhc2V0LnBvaW50ZXIgPT09IHVuZGVmaW5lZCkgcmV0dXJuXG4gICAgY29uc3Qgcm93ID0gdGhpcy4jcm93cy5nZXQocm93RWxlbWVudC5kYXRhc2V0LnBvaW50ZXIpXG4gICAgaWYgKCFyb3cpIHJldHVyblxuXG4gICAgY29uc3QgY29tbWFuZCA9IGV2ZW50Lm1ldGFLZXkgfHwgZXZlbnQuY3RybEtleVxuICAgIGlmIChjb21tYW5kICYmIGV2ZW50LmtleS50b0xvd2VyQ2FzZSgpID09PSBcInpcIikge1xuICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKVxuICAgICAgaWYgKGV2ZW50LnNoaWZ0S2V5KSB0aGlzLiNjYWxsYmFja3Mub25SZWRvKClcbiAgICAgIGVsc2UgdGhpcy4jY2FsbGJhY2tzLm9uVW5kbygpXG4gICAgICByZXR1cm5cbiAgICB9XG4gICAgaWYgKGNvbW1hbmQgJiYgZXZlbnQua2V5LnRvTG93ZXJDYXNlKCkgPT09IFwieVwiKSB7XG4gICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpXG4gICAgICB0aGlzLiNjYWxsYmFja3Mub25SZWRvKClcbiAgICAgIHJldHVyblxuICAgIH1cbiAgICBpZiAoY29tbWFuZCkgcmV0dXJuXG5cbiAgICBzd2l0Y2ggKGV2ZW50LmtleSkge1xuICAgICAgY2FzZSBcIkFycm93RG93blwiOlxuICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpXG4gICAgICAgIHRoaXMuI21vdmVTZWxlY3Rpb24oMSwgcm93LnBvaW50ZXIpXG4gICAgICAgIHJldHVyblxuICAgICAgY2FzZSBcIkFycm93VXBcIjpcbiAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKVxuICAgICAgICB0aGlzLiNtb3ZlU2VsZWN0aW9uKC0xLCByb3cucG9pbnRlcilcbiAgICAgICAgcmV0dXJuXG4gICAgICBjYXNlIFwiQXJyb3dSaWdodFwiOlxuICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpXG4gICAgICAgIGlmICghcm93Lmhhc0NoaWxkcmVuKSByZXR1cm5cbiAgICAgICAgaWYgKCFyb3cuZXhwYW5kZWQpIHtcbiAgICAgICAgICB0aGlzLiNleHBsaWNpdEV4cGFuZGVkLnNldChyb3cucG9pbnRlciwgdHJ1ZSlcbiAgICAgICAgICB0aGlzLiNhcHBseUV4cGFuZGVkKHJvdywgdHJ1ZSwgdHJ1ZSlcbiAgICAgICAgfSBlbHNlIGlmIChyb3cuY2hpbGRyZW4ubGVuZ3RoID4gMCkge1xuICAgICAgICAgIHRoaXMuc2V0U2VsZWN0aW9uKHJvdy5jaGlsZHJlblswXS5wb2ludGVyLCB7IGZvY3VzOiB0cnVlIH0pXG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuXG4gICAgICBjYXNlIFwiQXJyb3dMZWZ0XCI6XG4gICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KClcbiAgICAgICAgaWYgKHJvdy5oYXNDaGlsZHJlbiAmJiByb3cuZXhwYW5kZWQpIHtcbiAgICAgICAgICB0aGlzLiNleHBsaWNpdEV4cGFuZGVkLnNldChyb3cucG9pbnRlciwgZmFsc2UpXG4gICAgICAgICAgdGhpcy4jYXBwbHlFeHBhbmRlZChyb3csIGZhbHNlLCB0cnVlKVxuICAgICAgICB9IGVsc2UgaWYgKHJvdy5wb2ludGVyICE9PSBcIlwiKSB7XG4gICAgICAgICAgY29uc3QgcGFyZW50ID0gcGFyZW50UG9pbnRlcihyb3cucG9pbnRlcilcbiAgICAgICAgICBpZiAodGhpcy4jcm93cy5oYXMocGFyZW50KSkgdGhpcy5zZXRTZWxlY3Rpb24ocGFyZW50LCB7IGZvY3VzOiB0cnVlIH0pXG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuXG4gICAgICBjYXNlIFwiRW50ZXJcIjpcbiAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKVxuICAgICAgICBpZiAocm93Lmhhc0NoaWxkcmVuKSB0aGlzLiN0b2dnbGUocm93KVxuICAgICAgICBlbHNlIHRoaXMuYmVnaW5FZGl0VmFsdWUocm93LnBvaW50ZXIpXG4gICAgICAgIHJldHVyblxuICAgICAgY2FzZSBcIiBcIjpcbiAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKVxuICAgICAgICBpZiAocm93Lmhhc0NoaWxkcmVuKSB0aGlzLiN0b2dnbGUocm93KVxuICAgICAgICByZXR1cm5cbiAgICAgIGNhc2UgXCJGMlwiOlxuICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpXG4gICAgICAgIHRoaXMuYmVnaW5FZGl0S2V5KHJvdy5wb2ludGVyKVxuICAgICAgICByZXR1cm5cbiAgICAgIGNhc2UgXCJEZWxldGVcIjpcbiAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKVxuICAgICAgICBpZiAoIXRoaXMuI29wdGlvbnMucmVhZG9ubHkgJiYgcm93LnBvaW50ZXIgIT09IFwiXCIpIHRoaXMuI2NhbGxiYWNrcy5vbkRlbGV0ZShyb3cucG9pbnRlcilcbiAgICAgICAgcmV0dXJuXG4gICAgICBjYXNlIFwiK1wiOlxuICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpXG4gICAgICAgIGlmICghdGhpcy4jb3B0aW9ucy5yZWFkb25seSAmJiByb3cuaGFzQ2hpbGRyZW4pIHRoaXMuI2NhbGxiYWNrcy5vbkFkZENoaWxkKHJvdy5wb2ludGVyKVxuICAgICAgICByZXR1cm5cbiAgICAgIGNhc2UgXCJFc2NhcGVcIjpcbiAgICAgICAgdGhpcy4jY2xvc2VNZW51KClcbiAgICAgICAgcmV0dXJuXG4gICAgICBkZWZhdWx0OlxuICAgICAgICByZXR1cm5cbiAgICB9XG4gIH1cblxuICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gIC8vIFBvaW50ZXIgaW50ZXJhY3Rpb25zIGFuZCByb3cgbWVudVxuICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbiAgI2hhbmRsZUNsaWNrID0gKGV2ZW50OiBNb3VzZUV2ZW50KTogdm9pZCA9PiB7XG4gICAgY29uc3QgdGFyZ2V0ID0gZXZlbnQudGFyZ2V0XG4gICAgaWYgKCEodGFyZ2V0IGluc3RhbmNlb2YgRWxlbWVudCkpIHJldHVyblxuICAgIGlmICh0YXJnZXQuY2xvc2VzdChcImFcIikpIHJldHVyblxuXG4gICAgY29uc3Qgcm93RWxlbWVudCA9IHRhcmdldC5jbG9zZXN0PEhUTUxFbGVtZW50PihcIi5kYXRhLXJvd1wiKVxuICAgIGlmICghcm93RWxlbWVudCB8fCByb3dFbGVtZW50LmRhdGFzZXQucG9pbnRlciA9PT0gdW5kZWZpbmVkKSByZXR1cm5cbiAgICBjb25zdCByb3cgPSB0aGlzLiNyb3dzLmdldChyb3dFbGVtZW50LmRhdGFzZXQucG9pbnRlcilcbiAgICBpZiAoIXJvdykgcmV0dXJuXG5cbiAgICBjb25zdCBhY3Rpb25FbGVtZW50ID0gdGFyZ2V0LmNsb3Nlc3Q8SFRNTEVsZW1lbnQ+KFwiW2RhdGEtYWN0aW9uXVwiKVxuICAgIGNvbnN0IGFjdGlvbiA9IGFjdGlvbkVsZW1lbnQ/LmRhdGFzZXQuYWN0aW9uXG4gICAgaWYgKGFjdGlvbikge1xuICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKVxuICAgICAgaWYgKGFjdGlvbiA9PT0gXCJ0b2dnbGVcIikge1xuICAgICAgICB0aGlzLnNldFNlbGVjdGlvbihyb3cucG9pbnRlciwgeyBmb2N1czogdHJ1ZSB9KVxuICAgICAgICB0aGlzLiN0b2dnbGUocm93LCBldmVudC5zaGlmdEtleSlcbiAgICAgIH0gZWxzZSBpZiAoYWN0aW9uID09PSBcImFkZFwiKSB7XG4gICAgICAgIHRoaXMuc2V0U2VsZWN0aW9uKHJvdy5wb2ludGVyLCB7IGZvY3VzOiB0cnVlIH0pXG4gICAgICAgIHRoaXMuI2NhbGxiYWNrcy5vbkFkZENoaWxkKHJvdy5wb2ludGVyKVxuICAgICAgfSBlbHNlIGlmIChhY3Rpb24gPT09IFwiY29weVwiKSB7XG4gICAgICAgIHZvaWQgdGhpcy4jY29weVJvdyhyb3cpXG4gICAgICB9IGVsc2UgaWYgKGFjdGlvbiA9PT0gXCJtZW51XCIgJiYgYWN0aW9uRWxlbWVudCkge1xuICAgICAgICB0aGlzLnNldFNlbGVjdGlvbihyb3cucG9pbnRlciwgeyBmb2N1czogdHJ1ZSB9KVxuICAgICAgICB0aGlzLiNvcGVuTWVudShyb3csIGFjdGlvbkVsZW1lbnQpXG4gICAgICB9XG4gICAgICByZXR1cm5cbiAgICB9XG5cbiAgICBpZiAodGFyZ2V0LmNsb3Nlc3QoJ1tkYXRhLXJvbGU9XCJ0eXBlXCJdJykpIHtcbiAgICAgIHRoaXMuc2V0U2VsZWN0aW9uKHJvdy5wb2ludGVyLCB7IGZvY3VzOiB0cnVlIH0pXG4gICAgICBpZiAoIXRoaXMuI29wdGlvbnMucmVhZG9ubHkpIHRoaXMuI29wZW5UeXBlTWVudShyb3csIHRhcmdldClcbiAgICAgIHJldHVyblxuICAgIH1cblxuICAgIGlmICh0YXJnZXQuY2xvc2VzdCgnW2RhdGEtcm9sZT1cInZhbHVlXCJdJykpIHtcbiAgICAgIGNvbnN0IHdhc1NlbGVjdGVkID0gdGhpcy4jc2VsZWN0ZWQgPT09IHJvdy5wb2ludGVyXG4gICAgICB0aGlzLnNldFNlbGVjdGlvbihyb3cucG9pbnRlciwgeyBmb2N1czogdHJ1ZSB9KVxuICAgICAgaWYgKCF0aGlzLiNvcHRpb25zLnJlYWRvbmx5KSB7XG4gICAgICAgIC8vIEEgYm9vbGVhbiBzaG91bGQgbm90IGNoYW5nZSBvbiB0aGUgZmlyc3QgY2xpY2sgdGhhdCBvbmx5IHNlbGVjdHMgaXQuXG4gICAgICAgIGlmIChyb3cudHlwZSA9PT0gXCJib29sZWFuXCIgJiYgIXdhc1NlbGVjdGVkKSByZXR1cm5cbiAgICAgICAgdGhpcy5iZWdpbkVkaXRWYWx1ZShyb3cucG9pbnRlcilcbiAgICAgIH1cbiAgICAgIHJldHVyblxuICAgIH1cblxuICAgIHRoaXMuc2V0U2VsZWN0aW9uKHJvdy5wb2ludGVyLCB7IGZvY3VzOiB0cnVlIH0pXG4gIH1cblxuICAjaGFuZGxlRG91YmxlQ2xpY2sgPSAoZXZlbnQ6IE1vdXNlRXZlbnQpOiB2b2lkID0+IHtcbiAgICBjb25zdCB0YXJnZXQgPSBldmVudC50YXJnZXRcbiAgICBpZiAoISh0YXJnZXQgaW5zdGFuY2VvZiBFbGVtZW50KSkgcmV0dXJuXG5cbiAgICBjb25zdCByb3dFbGVtZW50ID0gdGFyZ2V0LmNsb3Nlc3Q8SFRNTEVsZW1lbnQ+KFwiLmRhdGEtcm93XCIpXG4gICAgaWYgKCFyb3dFbGVtZW50IHx8IHJvd0VsZW1lbnQuZGF0YXNldC5wb2ludGVyID09PSB1bmRlZmluZWQpIHJldHVyblxuICAgIGNvbnN0IHJvdyA9IHRoaXMuI3Jvd3MuZ2V0KHJvd0VsZW1lbnQuZGF0YXNldC5wb2ludGVyKVxuICAgIGlmICghcm93KSByZXR1cm5cblxuICAgIGlmICh0YXJnZXQuY2xvc2VzdCgnW2RhdGEtcm9sZT1cImtleVwiXScpKSB7XG4gICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpXG4gICAgICB0aGlzLmJlZ2luRWRpdEtleShyb3cucG9pbnRlcilcbiAgICAgIHJldHVyblxuICAgIH1cbiAgICBpZiAodGFyZ2V0LmNsb3Nlc3QoJ1tkYXRhLXJvbGU9XCJ2YWx1ZVwiXScpKSB7XG4gICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpXG4gICAgICAvLyBCb29sZWFuL251bGwgdmFsdWVzIGFyZSBoYW5kbGVkIGJ5IHRoZSBjbGljayBmbG93OyBkbyBub3QgdG9nZ2xlIHR3aWNlLlxuICAgICAgaWYgKHJvdy50eXBlICE9PSBcImJvb2xlYW5cIiAmJiByb3cudHlwZSAhPT0gXCJudWxsXCIpIHtcbiAgICAgICAgdGhpcy5iZWdpbkVkaXRWYWx1ZShyb3cucG9pbnRlcilcbiAgICAgIH1cbiAgICAgIHJldHVyblxuICAgIH1cbiAgICBpZiAocm93Lmhhc0NoaWxkcmVuICYmICF0YXJnZXQuY2xvc2VzdChcImJ1dHRvbiwgYSwgW2RhdGEtYWN0aW9uXSwgLmV4cGFuZCwgLmVsbGlwc2lzXCIpKSB7XG4gICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpXG4gICAgICB0aGlzLiN0b2dnbGUocm93KVxuICAgIH1cbiAgfVxuXG4gICNvcGVuVHlwZU1lbnUocm93OiBSb3dWaWV3LCBhbmNob3I6IEVsZW1lbnQpOiB2b2lkIHtcbiAgICBpZiAodGhpcy4jb3B0aW9ucy5yZWFkb25seSkgcmV0dXJuXG4gICAgdGhpcy4jb3Blbk1lbnUocm93LCBhbmNob3IsIHRydWUpXG4gIH1cblxuICAjb3Blbk1lbnUocm93OiBSb3dWaWV3LCBhbmNob3I6IEVsZW1lbnQsIHR5cGVTZWN0aW9uT25seSA9IGZhbHNlKTogdm9pZCB7XG4gICAgdGhpcy4jY2xvc2VNZW51KClcblxuICAgIGNvbnN0IG1lbnUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpXG4gICAgbWVudS5jbGFzc05hbWUgPSBcInJvdy1tZW51XCJcbiAgICBtZW51LnNldEF0dHJpYnV0ZShcInJvbGVcIiwgXCJtZW51XCIpXG4gICAgbWVudS5kYXRhc2V0LnBvaW50ZXIgPSByb3cucG9pbnRlclxuXG4gICAgaWYgKCF0eXBlU2VjdGlvbk9ubHkpIHtcbiAgICAgIGlmIChyb3cucG9pbnRlciAhPT0gXCJcIikge1xuICAgICAgICB0aGlzLiNhZGRNZW51SXRlbShtZW51LCBcIkR1cGxpY2F0ZVwiLCAoKSA9PiB0aGlzLiNjYWxsYmFja3Mub25EdXBsaWNhdGUocm93LnBvaW50ZXIpKVxuICAgICAgfVxuICAgICAgdGhpcy4jYWRkTWVudUl0ZW0obWVudSwgXCJDb3B5IEpTT05cIiwgKCkgPT4gdm9pZCB0aGlzLiNjb3B5Um93KHJvdykpXG4gICAgICBpZiAocm93LnBvaW50ZXIgIT09IFwiXCIpIHtcbiAgICAgICAgdGhpcy4jYWRkTWVudUl0ZW0obWVudSwgXCJEZWxldGVcIiwgKCkgPT4gdGhpcy4jY2FsbGJhY2tzLm9uRGVsZXRlKHJvdy5wb2ludGVyKSwgdHJ1ZSlcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNlcGFyYXRvciA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIilcbiAgICAgIHNlcGFyYXRvci5jbGFzc05hbWUgPSBcInJvdy1tZW51LXNlcGFyYXRvclwiXG4gICAgICBtZW51LmFwcGVuZENoaWxkKHNlcGFyYXRvcilcbiAgICB9XG5cbiAgICBjb25zdCBsYWJlbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIilcbiAgICBsYWJlbC5jbGFzc05hbWUgPSBcInJvdy1tZW51LWxhYmVsXCJcbiAgICBsYWJlbC50ZXh0Q29udGVudCA9IFwiVHlwZVwiXG4gICAgbWVudS5hcHBlbmRDaGlsZChsYWJlbClcblxuICAgIGNvbnN0IHR5cGVSb3cgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpXG4gICAgdHlwZVJvdy5jbGFzc05hbWUgPSBcInJvdy1tZW51LXR5cGVzXCJcbiAgICBmb3IgKGNvbnN0IHR5cGUgb2YgVFlQRV9DSE9JQ0VTKSB7XG4gICAgICBjb25zdCBidXR0b24gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiYnV0dG9uXCIpXG4gICAgICBidXR0b24udHlwZSA9IFwiYnV0dG9uXCJcbiAgICAgIGJ1dHRvbi5jbGFzc05hbWUgPSBcInJvdy1tZW51LXR5cGVcIlxuICAgICAgYnV0dG9uLmRhdGFzZXQudHlwZSA9IHR5cGVcbiAgICAgIGJ1dHRvbi50ZXh0Q29udGVudCA9IHR5cGVcbiAgICAgIGJ1dHRvbi5zZXRBdHRyaWJ1dGUoXCJhcmlhLXByZXNzZWRcIiwgU3RyaW5nKHJvdy50eXBlID09PSB0eXBlKSlcbiAgICAgIGJ1dHRvbi5jbGFzc0xpc3QudG9nZ2xlKFwiYWN0aXZlXCIsIHJvdy50eXBlID09PSB0eXBlKVxuICAgICAgYnV0dG9uLmFkZEV2ZW50TGlzdGVuZXIoXCJjbGlja1wiLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuI2Nsb3NlTWVudSgpXG4gICAgICAgIHRoaXMuI2NhbGxiYWNrcy5vbkNoYW5nZVR5cGUocm93LnBvaW50ZXIsIHR5cGUpXG4gICAgICAgIHRoaXMuI2ZvY3VzQWZ0ZXJBY3Rpb24ocm93LnBvaW50ZXIpXG4gICAgICB9KVxuICAgICAgdHlwZVJvdy5hcHBlbmRDaGlsZChidXR0b24pXG4gICAgfVxuICAgIG1lbnUuYXBwZW5kQ2hpbGQodHlwZVJvdylcblxuICAgIG1lbnUuc3R5bGUucG9zaXRpb24gPSBcImZpeGVkXCJcbiAgICBtZW51LnN0eWxlLnZpc2liaWxpdHkgPSBcImhpZGRlblwiXG4gICAgdGhpcy4jc2hhZG93Um9vdC5hcHBlbmRDaGlsZChtZW51KVxuXG4gICAgbWVudS5hZGRFdmVudExpc3RlbmVyKFwia2V5ZG93blwiLCAoZXZlbnQpID0+IHtcbiAgICAgIGlmIChldmVudC5rZXkgPT09IFwiRXNjYXBlXCIpIHtcbiAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKVxuICAgICAgICB0aGlzLiNjbG9zZU1lbnUoKVxuICAgICAgICB0aGlzLnNldFNlbGVjdGlvbihyb3cucG9pbnRlciwgeyBmb2N1czogdHJ1ZSB9KVxuICAgICAgICByZXR1cm5cbiAgICAgIH1cbiAgICAgIGlmIChldmVudC5rZXkgIT09IFwiQXJyb3dEb3duXCIgJiYgZXZlbnQua2V5ICE9PSBcIkFycm93VXBcIikgcmV0dXJuXG4gICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpXG4gICAgICBjb25zdCBidXR0b25zID0gQXJyYXkuZnJvbShtZW51LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KFwiYnV0dG9uXCIpKVxuICAgICAgY29uc3QgYWN0aXZlID0gdGhpcy4jc2hhZG93Um9vdC5hY3RpdmVFbGVtZW50XG4gICAgICBjb25zdCBpbmRleCA9IGJ1dHRvbnMuaW5kZXhPZihhY3RpdmUgYXMgSFRNTEJ1dHRvbkVsZW1lbnQpXG4gICAgICBjb25zdCBkaXJlY3Rpb24gPSBldmVudC5rZXkgPT09IFwiQXJyb3dEb3duXCIgPyAxIDogLTFcbiAgICAgIGNvbnN0IG5leHQgPSBidXR0b25zWyhpbmRleCArIGRpcmVjdGlvbiArIGJ1dHRvbnMubGVuZ3RoKSAlIGJ1dHRvbnMubGVuZ3RoXVxuICAgICAgbmV4dD8uZm9jdXMoKVxuICAgIH0pXG5cbiAgICBjb25zdCByZWN0ID0gYW5jaG9yLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpXG4gICAgY29uc3Qgdmlld3BvcnRXaWR0aCA9IHR5cGVvZiB3aW5kb3cgPT09IFwidW5kZWZpbmVkXCIgPyAxMDI0IDogd2luZG93LmlubmVyV2lkdGhcbiAgICBjb25zdCB2aWV3cG9ydEhlaWdodCA9IHR5cGVvZiB3aW5kb3cgPT09IFwidW5kZWZpbmVkXCIgPyA3NjggOiB3aW5kb3cuaW5uZXJIZWlnaHRcbiAgICBjb25zdCBtZW51UmVjdCA9IG1lbnUuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KClcbiAgICBtZW51LnN0eWxlLmxlZnQgPSBgJHtNYXRoLm1heCg4LCBNYXRoLm1pbihyZWN0LmxlZnQsIHZpZXdwb3J0V2lkdGggLSBtZW51UmVjdC53aWR0aCAtIDgpKX1weGBcbiAgICBtZW51LnN0eWxlLnRvcCA9IGAke01hdGgubWF4KDgsIE1hdGgubWluKHJlY3QuYm90dG9tICsgNCwgdmlld3BvcnRIZWlnaHQgLSBtZW51UmVjdC5oZWlnaHQgLSA4KSl9cHhgXG4gICAgbWVudS5zdHlsZS52aXNpYmlsaXR5ID0gXCJcIlxuXG4gICAgY29uc3Qgb25Qb2ludGVyRG93biA9IChldmVudDogRXZlbnQpOiB2b2lkID0+IHtcbiAgICAgIGlmICghZXZlbnQuY29tcG9zZWRQYXRoKCkuaW5jbHVkZXMobWVudSkpIHRoaXMuI2Nsb3NlTWVudSgpXG4gICAgfVxuICAgIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoXCJwb2ludGVyZG93blwiLCBvblBvaW50ZXJEb3duLCB0cnVlKVxuICAgIHRoaXMuI21lbnVDbGVhbnVwID0gKCkgPT4gZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcihcInBvaW50ZXJkb3duXCIsIG9uUG9pbnRlckRvd24sIHRydWUpXG4gICAgdGhpcy4jbWVudSA9IG1lbnVcblxuICAgIGNvbnN0IGZpcnN0QnV0dG9uID0gbWVudS5xdWVyeVNlbGVjdG9yPEhUTUxCdXR0b25FbGVtZW50PihcImJ1dHRvblwiKVxuICAgIGZpcnN0QnV0dG9uPy5mb2N1cygpXG4gIH1cblxuICAjYWRkTWVudUl0ZW0obWVudTogSFRNTERpdkVsZW1lbnQsIGxhYmVsOiBzdHJpbmcsIGFjdGlvbjogKCkgPT4gdm9pZCwgZGFuZ2VyID0gZmFsc2UpOiB2b2lkIHtcbiAgICBjb25zdCBidXR0b24gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiYnV0dG9uXCIpXG4gICAgYnV0dG9uLnR5cGUgPSBcImJ1dHRvblwiXG4gICAgYnV0dG9uLmNsYXNzTmFtZSA9IGByb3ctbWVudS1pdGVtJHtkYW5nZXIgPyBcIiBkYW5nZXJcIiA6IFwiXCJ9YFxuICAgIGJ1dHRvbi5zZXRBdHRyaWJ1dGUoXCJyb2xlXCIsIFwibWVudWl0ZW1cIilcbiAgICBidXR0b24udGV4dENvbnRlbnQgPSBsYWJlbFxuICAgIGJ1dHRvbi5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgKCkgPT4ge1xuICAgICAgY29uc3QgcG9pbnRlciA9IG1lbnUuZGF0YXNldC5wb2ludGVyID8/IFwiXCJcbiAgICAgIHRoaXMuI2Nsb3NlTWVudSgpXG4gICAgICBhY3Rpb24oKVxuICAgICAgdGhpcy4jZm9jdXNBZnRlckFjdGlvbihwb2ludGVyKVxuICAgIH0pXG4gICAgbWVudS5hcHBlbmRDaGlsZChidXR0b24pXG4gIH1cblxuICAjZm9jdXNBZnRlckFjdGlvbihwcmVmZXJyZWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IHBvaW50ZXIgPVxuICAgICAgdGhpcy4jc2VsZWN0ZWQgIT09IG51bGwgJiYgdGhpcy4jcm93cy5oYXModGhpcy4jc2VsZWN0ZWQpXG4gICAgICAgID8gdGhpcy4jc2VsZWN0ZWRcbiAgICAgICAgOiB0aGlzLiNyb3dzLmhhcyhwcmVmZXJyZWQpXG4gICAgICAgICAgPyBwcmVmZXJyZWRcbiAgICAgICAgICA6IFwiXCJcbiAgICBpZiAodGhpcy4jcm93cy5oYXMocG9pbnRlcikpIHtcbiAgICAgIHRoaXMuc2V0U2VsZWN0aW9uKHBvaW50ZXIsIHsgZm9jdXM6IHRydWUsIGVtaXQ6IGZhbHNlIH0pXG4gICAgICByZXR1cm5cbiAgICB9XG4gICAgdGhpcy4jcm93cy5nZXQoXCJcIik/LmVsZW1lbnQuZm9jdXMoeyBwcmV2ZW50U2Nyb2xsOiB0cnVlIH0pXG4gIH1cblxuICAjY2xvc2VNZW51KCk6IHZvaWQge1xuICAgIHRoaXMuI21lbnVDbGVhbnVwPy4oKVxuICAgIHRoaXMuI21lbnVDbGVhbnVwID0gbnVsbFxuICAgIHRoaXMuI21lbnU/LnJlbW92ZSgpXG4gICAgdGhpcy4jbWVudSA9IG51bGxcbiAgfVxuXG4gIGFzeW5jICNjb3B5Um93KHJvdzogUm93Vmlldyk6IFByb21pc2U8dm9pZD4ge1xuICAgIGNvbnN0IGluZGVudCA9IE1hdGgubWF4KDAsIE1hdGguZmxvb3IodGhpcy4jb3B0aW9ucy5pbmRlbnQpKVxuICAgIGxldCB0ZXh0ID0gSlNPTi5zdHJpbmdpZnkocm93LnZhbHVlLCBudWxsLCBpbmRlbnQpXG4gICAgaWYgKHRleHQgPT09IHVuZGVmaW5lZCkgdGV4dCA9IFwibnVsbFwiXG5cbiAgICBpZiAodGhpcy4jb3B0aW9ucy5jb3B5V2l0aEtleSAmJiByb3cua2V5ICE9PSBudWxsKSB7XG4gICAgICBjb25zdCBrZXlUZXh0ID0gcm93LmtleUlzSW5kZXggPyByb3cua2V5IDogSlNPTi5zdHJpbmdpZnkocm93LmtleSlcbiAgICAgIHRleHQgPSBgJHtrZXlUZXh0fTogJHt0ZXh0fWBcbiAgICB9XG5cbiAgICBhd2FpdCB0aGlzLiN3cml0ZUNsaXBib2FyZCh0ZXh0KVxuICB9XG5cbiAgYXN5bmMgI3dyaXRlQ2xpcGJvYXJkKHRleHQ6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICAgIHRyeSB7XG4gICAgICBpZiAobmF2aWdhdG9yLmNsaXBib2FyZD8ud3JpdGVUZXh0KSB7XG4gICAgICAgIGF3YWl0IG5hdmlnYXRvci5jbGlwYm9hcmQud3JpdGVUZXh0KHRleHQpXG4gICAgICAgIHJldHVyblxuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIHRoZSBsZWdhY3kgcGF0aC5cbiAgICB9XG5cbiAgICB0cnkge1xuICAgICAgY29uc3QgYXJlYSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJ0ZXh0YXJlYVwiKVxuICAgICAgYXJlYS52YWx1ZSA9IHRleHRcbiAgICAgIGFyZWEuc3R5bGUucG9zaXRpb24gPSBcImZpeGVkXCJcbiAgICAgIGFyZWEuc3R5bGUub3BhY2l0eSA9IFwiMFwiXG4gICAgICB0aGlzLiNzaGFkb3dSb290LmFwcGVuZENoaWxkKGFyZWEpXG4gICAgICBhcmVhLnNlbGVjdCgpXG4gICAgICBpZiAodHlwZW9mIGRvY3VtZW50LmV4ZWNDb21tYW5kID09PSBcImZ1bmN0aW9uXCIpIHtcbiAgICAgICAgZG9jdW1lbnQuZXhlY0NvbW1hbmQoXCJjb3B5XCIpXG4gICAgICB9XG4gICAgICBhcmVhLnJlbW92ZSgpXG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBDbGlwYm9hcmQgYWNjZXNzIGlzIGJlc3QgZWZmb3J0LlxuICAgIH1cbiAgfVxuXG4gIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgLy8gSW5saW5lIGVkaXRpbmdcbiAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG4gICNjcmVhdGVJbnB1dChcbiAgICBraW5kOiBcInZhbHVlXCIgfCBcImtleVwiLFxuICAgIHZhbHVlOiBzdHJpbmcsXG4gICAgYXJpYUxhYmVsOiBzdHJpbmcsXG4gICAgbXVsdGlsaW5lID0gZmFsc2VcbiAgKTogSFRNTElucHV0RWxlbWVudCB8IEhUTUxUZXh0QXJlYUVsZW1lbnQge1xuICAgIGNvbnN0IGlucHV0ID0gbXVsdGlsaW5lID8gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInRleHRhcmVhXCIpIDogZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImlucHV0XCIpXG4gICAgaWYgKGlucHV0IGluc3RhbmNlb2YgSFRNTFRleHRBcmVhRWxlbWVudCkge1xuICAgICAgaW5wdXQucm93cyA9IDFcbiAgICAgIGlucHV0LndyYXAgPSBcInNvZnRcIlxuICAgIH0gZWxzZSB7XG4gICAgICBpbnB1dC50eXBlID0gXCJ0ZXh0XCJcbiAgICB9XG4gICAgaW5wdXQuY2xhc3NOYW1lID0gYGVkaXRvci1pbnB1dCAke2tpbmR9LWlucHV0YFxuICAgIGlucHV0LnZhbHVlID0gdmFsdWVcbiAgICBpbnB1dC5hdXRvY29tcGxldGUgPSBcIm9mZlwiXG4gICAgaW5wdXQuc3BlbGxjaGVjayA9IGZhbHNlXG4gICAgaW5wdXQuc2V0QXR0cmlidXRlKFwiYXJpYS1sYWJlbFwiLCBhcmlhTGFiZWwpXG4gICAgdGhpcy4jYWRqdXN0SW5wdXRTaXplKGlucHV0KVxuICAgIHJldHVybiBpbnB1dFxuICB9XG5cbiAgI2FkanVzdElucHV0U2l6ZShpbnB1dDogSFRNTElucHV0RWxlbWVudCB8IEhUTUxUZXh0QXJlYUVsZW1lbnQpOiB2b2lkIHtcbiAgICBpZiAoaW5wdXQudGFnTmFtZSA9PT0gXCJURVhUQVJFQVwiKSB7XG4gICAgICBjb25zdCB0ZXh0YXJlYSA9IGlucHV0IGFzIEhUTUxUZXh0QXJlYUVsZW1lbnRcbiAgICAgIGNvbnN0IGxvbmdlc3RMaW5lID0gdGV4dGFyZWEudmFsdWUuc3BsaXQoXCJcXG5cIikucmVkdWNlKChsb25nZXN0LCBsaW5lKSA9PiBNYXRoLm1heChsb25nZXN0LCBsaW5lLmxlbmd0aCksIDApXG4gICAgICB0ZXh0YXJlYS5zdHlsZS53aWR0aCA9IGBtaW4oJHtNYXRoLm1pbig2MCwgTWF0aC5tYXgoOCwgbG9uZ2VzdExpbmUgKyAxKSl9Y2gsIDEwMCUpYFxuICAgICAgdGV4dGFyZWEuc3R5bGUuaGVpZ2h0ID0gXCJhdXRvXCJcbiAgICAgIGNvbnN0IGhlaWdodCA9IHRleHRhcmVhLnNjcm9sbEhlaWdodFxuICAgICAgaWYgKGhlaWdodCA+IDApIHtcbiAgICAgICAgY29uc3QgbWF4aW11bSA9IDIyMFxuICAgICAgICB0ZXh0YXJlYS5zdHlsZS5oZWlnaHQgPSBgJHtNYXRoLm1pbihoZWlnaHQsIG1heGltdW0pfXB4YFxuICAgICAgICB0ZXh0YXJlYS5zdHlsZS5vdmVyZmxvd1kgPSBoZWlnaHQgPiBtYXhpbXVtID8gXCJhdXRvXCIgOiBcImhpZGRlblwiXG4gICAgICB9XG4gICAgICByZXR1cm5cbiAgICB9XG4gICAgaW5wdXQuc3R5bGUud2lkdGggPSBgbWluKCR7TWF0aC5tYXgoNCwgaW5wdXQudmFsdWUubGVuZ3RoICsgMSl9Y2gsIDEwMCUpYFxuICB9XG5cbiAgI2hhbmRsZUVkaXRJbnB1dCA9ICgpOiB2b2lkID0+IHtcbiAgICBjb25zdCBzdGF0ZSA9IHRoaXMuI2VkaXRpbmdcbiAgICBpZiAoIXN0YXRlKSByZXR1cm5cbiAgICB0aGlzLiNhZGp1c3RJbnB1dFNpemUoc3RhdGUuaW5wdXQpXG4gICAgc3RhdGUuaW5wdXQuY2xhc3NMaXN0LnJlbW92ZShcImludmFsaWRcIilcbiAgICBzdGF0ZS5pbnB1dC5yZW1vdmVBdHRyaWJ1dGUoXCJhcmlhLWludmFsaWRcIilcbiAgICBpZiAoc3RhdGUuZXJyb3IpIHtcbiAgICAgIHN0YXRlLmVycm9yLnJlbW92ZSgpXG4gICAgICBzdGF0ZS5lcnJvciA9IG51bGxcbiAgICB9XG4gICAgc3RhdGUucm93LmVsZW1lbnQuY2xhc3NMaXN0LnJlbW92ZShcImludmFsaWRcIilcblxuICAgIGlmIChzdGF0ZS5tb2RlID09PSBcInZhbHVlXCIpIHtcbiAgICAgIGNvbnN0IHJlc3VsdCA9IHRoaXMuI3BhcnNlVmFsdWUoc3RhdGUucm93LCBzdGF0ZS5pbnB1dC52YWx1ZSlcbiAgICAgIHRoaXMuI2NhbGxiYWNrcy5vbklucHV0KHN0YXRlLnJvdy5wb2ludGVyLCBzdGF0ZS5pbnB1dC52YWx1ZSwgcmVzdWx0Lm9rID8gcmVzdWx0LnZhbHVlIDogdW5kZWZpbmVkLCByZXN1bHQub2spXG4gICAgfVxuICB9XG5cbiAgI2hhbmRsZUVkaXRLZXlEb3duID0gKGV2ZW50OiBFdmVudCk6IHZvaWQgPT4ge1xuICAgIGNvbnN0IHN0YXRlID0gdGhpcy4jZWRpdGluZ1xuICAgIGlmICghc3RhdGUpIHJldHVyblxuICAgIGNvbnN0IGtleWJvYXJkRXZlbnQgPSBldmVudCBhcyBLZXlib2FyZEV2ZW50XG5cbiAgICAvLyBEbyBub3QgY29tbWl0IHdoaWxlIGFuIElNRSBjb21wb3NpdGlvbiBpcyBhY3RpdmUuXG4gICAgaWYgKGtleWJvYXJkRXZlbnQuaXNDb21wb3NpbmcpIHJldHVyblxuXG4gICAgaWYgKGtleWJvYXJkRXZlbnQua2V5ID09PSBcIkVudGVyXCIpIHtcbiAgICAgIC8vIFNoaWZ0K0VudGVyIGluc2VydHMgYSBsaW5lIGJyZWFrIGluIG11bHRpbGluZSBzdHJpbmcgdmFsdWVzLlxuICAgICAgaWYgKHN0YXRlLmlucHV0LnRhZ05hbWUgPT09IFwiVEVYVEFSRUFcIiAmJiBrZXlib2FyZEV2ZW50LnNoaWZ0S2V5KSByZXR1cm5cbiAgICAgIGtleWJvYXJkRXZlbnQucHJldmVudERlZmF1bHQoKVxuICAgICAga2V5Ym9hcmRFdmVudC5zdG9wUHJvcGFnYXRpb24oKVxuICAgICAgdGhpcy4jY29tbWl0RWRpdCgpXG4gICAgICByZXR1cm5cbiAgICB9XG4gICAgaWYgKGtleWJvYXJkRXZlbnQua2V5ID09PSBcIkVzY2FwZVwiKSB7XG4gICAgICBrZXlib2FyZEV2ZW50LnByZXZlbnREZWZhdWx0KClcbiAgICAgIGtleWJvYXJkRXZlbnQuc3RvcFByb3BhZ2F0aW9uKClcbiAgICAgIGNvbnN0IHBvaW50ZXIgPSBzdGF0ZS5yb3cucG9pbnRlclxuICAgICAgdGhpcy4jY2FuY2VsRWRpdCgpXG4gICAgICB0aGlzLnNldFNlbGVjdGlvbihwb2ludGVyLCB7IGZvY3VzOiB0cnVlLCBlbWl0OiBmYWxzZSB9KVxuICAgICAgcmV0dXJuXG4gICAgfVxuICAgIGlmIChrZXlib2FyZEV2ZW50LmtleSA9PT0gXCJUYWJcIikge1xuICAgICAga2V5Ym9hcmRFdmVudC5wcmV2ZW50RGVmYXVsdCgpXG4gICAgICBrZXlib2FyZEV2ZW50LnN0b3BQcm9wYWdhdGlvbigpXG4gICAgICBjb25zdCBwb2ludGVyID0gc3RhdGUucm93LnBvaW50ZXJcbiAgICAgIGNvbnN0IGRpcmVjdGlvbiA9IGtleWJvYXJkRXZlbnQuc2hpZnRLZXkgPyAtMSA6IDFcbiAgICAgIHRoaXMuI2NvbW1pdEVkaXQoKVxuICAgICAgLy8gU3RheSBpbiB0aGUgZmllbGQgd2hlbiB2YWxpZGF0aW9uIGZhaWxlZC5cbiAgICAgIGlmICh0aGlzLiNlZGl0aW5nKSByZXR1cm5cbiAgICAgIGlmIChzdGF0ZS5tb2RlID09PSBcInZhbHVlXCIpIHtcbiAgICAgICAgdGhpcy4jZm9jdXNSZWxhdGl2ZShwb2ludGVyLCBkaXJlY3Rpb24sIHRydWUpXG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgI2hhbmRsZUVkaXRCbHVyID0gKCk6IHZvaWQgPT4ge1xuICAgIGlmICghdGhpcy4jZWRpdGluZyB8fCB0aGlzLiNlZGl0aW5nLnNldHRsZWQpIHJldHVyblxuICAgIHRoaXMuI2NvbW1pdEVkaXQoKVxuICB9XG5cbiAgI2NvbW1pdEVkaXQoKTogdm9pZCB7XG4gICAgY29uc3Qgc3RhdGUgPSB0aGlzLiNlZGl0aW5nXG4gICAgaWYgKCFzdGF0ZSB8fCBzdGF0ZS5zZXR0bGVkKSByZXR1cm5cblxuICAgIGNvbnN0IHJhdyA9IHN0YXRlLmlucHV0LnZhbHVlXG5cbiAgICBpZiAoc3RhdGUubW9kZSA9PT0gXCJ2YWx1ZVwiKSB7XG4gICAgICBjb25zdCByZXN1bHQgPSB0aGlzLiNwYXJzZVZhbHVlKHN0YXRlLnJvdywgcmF3KVxuICAgICAgaWYgKCFyZXN1bHQub2spIHtcbiAgICAgICAgdGhpcy4jbWFya0ludmFsaWQoc3RhdGUsIHJlc3VsdC5tZXNzYWdlKVxuICAgICAgICByZXR1cm5cbiAgICAgIH1cbiAgICAgIHN0YXRlLnNldHRsZWQgPSB0cnVlXG4gICAgICB0aGlzLiNjbGVhbnVwRWRpdCgpXG4gICAgICBpZiAoIU9iamVjdC5pcyhyZXN1bHQudmFsdWUsIHN0YXRlLnJvdy52YWx1ZSkpIHtcbiAgICAgICAgdGhpcy4jY2FsbGJhY2tzLm9uQ29tbWl0VmFsdWUoc3RhdGUucm93LnBvaW50ZXIsIHJlc3VsdC52YWx1ZSlcbiAgICAgIH1cbiAgICAgIHRoaXMuc2V0U2VsZWN0aW9uKHN0YXRlLnJvdy5wb2ludGVyLCB7IGZvY3VzOiB0cnVlLCBlbWl0OiBmYWxzZSB9KVxuICAgICAgcmV0dXJuXG4gICAgfVxuXG4gICAgaWYgKHJhdyA9PT0gXCJcIikge1xuICAgICAgdGhpcy4jbWFya0ludmFsaWQoc3RhdGUsIFwiQSBrZXkgbXVzdCBub3QgYmUgZW1wdHlcIilcbiAgICAgIHJldHVyblxuICAgIH1cbiAgICBpZiAocmF3ICE9PSBzdGF0ZS5yb3cua2V5KSB7XG4gICAgICBjb25zdCBwYXJlbnRWYWx1ZSA9IHRoaXMuI3Jvb3QgPT09IHVuZGVmaW5lZCA/IG51bGwgOiBnZXRBdCh0aGlzLiNyb290LCBwYXJlbnRQb2ludGVyKHN0YXRlLnJvdy5wb2ludGVyKSlcbiAgICAgIGlmIChpc0pzb25PYmplY3QocGFyZW50VmFsdWUpICYmIE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbChwYXJlbnRWYWx1ZSwgcmF3KSkge1xuICAgICAgICB0aGlzLiNtYXJrSW52YWxpZChzdGF0ZSwgYEtleSBcIiR7cmF3fVwiIGFscmVhZHkgZXhpc3RzYClcbiAgICAgICAgcmV0dXJuXG4gICAgICB9XG4gICAgfVxuXG4gICAgc3RhdGUuc2V0dGxlZCA9IHRydWVcbiAgICB0aGlzLiNjbGVhbnVwRWRpdCgpXG4gICAgaWYgKHJhdyAhPT0gc3RhdGUucm93LmtleSkge1xuICAgICAgdGhpcy4jY2FsbGJhY2tzLm9uQ29tbWl0S2V5KHN0YXRlLnJvdy5wb2ludGVyLCByYXcpXG4gICAgfVxuICAgIGlmICh0aGlzLiNzZWxlY3RlZCAhPT0gbnVsbCkge1xuICAgICAgdGhpcy5zZXRTZWxlY3Rpb24odGhpcy4jc2VsZWN0ZWQsIHsgZm9jdXM6IHRydWUsIGVtaXQ6IGZhbHNlIH0pXG4gICAgfVxuICB9XG5cbiAgI3BhcnNlVmFsdWUocm93OiBSb3dWaWV3LCByYXc6IHN0cmluZyk6IFBhcnNlUmVzdWx0IHtcbiAgICBzd2l0Y2ggKHJvdy50eXBlKSB7XG4gICAgICBjYXNlIFwic3RyaW5nXCI6XG4gICAgICAgIHJldHVybiB7IG9rOiB0cnVlLCB2YWx1ZTogcmF3IH1cbiAgICAgIGNhc2UgXCJudW1iZXJcIjoge1xuICAgICAgICBjb25zdCBudW1iZXIgPSBwYXJzZUpzb25OdW1iZXIocmF3KVxuICAgICAgICBpZiAobnVtYmVyID09PSBudWxsKSByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6IFwiRW50ZXIgYSB2YWxpZCBudW1iZXJcIiB9XG4gICAgICAgIHJldHVybiB7IG9rOiB0cnVlLCB2YWx1ZTogbnVtYmVyIH1cbiAgICAgIH1cbiAgICAgIGRlZmF1bHQ6XG4gICAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogXCJUaGlzIHZhbHVlIGNhbm5vdCBiZSBlZGl0ZWQgYXMgdGV4dFwiIH1cbiAgICB9XG4gIH1cblxuICAjbWFya0ludmFsaWQoc3RhdGU6IEVkaXRTdGF0ZSwgbWVzc2FnZTogc3RyaW5nKTogdm9pZCB7XG4gICAgc3RhdGUuaW5wdXQuY2xhc3NMaXN0LmFkZChcImludmFsaWRcIilcbiAgICBzdGF0ZS5pbnB1dC5zZXRBdHRyaWJ1dGUoXCJhcmlhLWludmFsaWRcIiwgXCJ0cnVlXCIpXG4gICAgc3RhdGUuaW5wdXQudGl0bGUgPSBtZXNzYWdlXG4gICAgc3RhdGUucm93LmVsZW1lbnQuY2xhc3NMaXN0LmFkZChcImludmFsaWRcIilcblxuICAgIGlmICghc3RhdGUuZXJyb3IpIHtcbiAgICAgIGNvbnN0IGVycm9yID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInNwYW5cIilcbiAgICAgIGVycm9yLmNsYXNzTmFtZSA9IFwiZWRpdC1lcnJvclwiXG4gICAgICBlcnJvci5zZXRBdHRyaWJ1dGUoXCJyb2xlXCIsIFwiYWxlcnRcIilcbiAgICAgIHN0YXRlLmlucHV0LmFmdGVyKGVycm9yKVxuICAgICAgc3RhdGUuZXJyb3IgPSBlcnJvclxuICAgIH1cbiAgICBzdGF0ZS5lcnJvci50ZXh0Q29udGVudCA9IG1lc3NhZ2VcbiAgfVxuXG4gICNjbGVhbnVwRWRpdCgpOiB2b2lkIHtcbiAgICBjb25zdCBzdGF0ZSA9IHRoaXMuI2VkaXRpbmdcbiAgICBpZiAoIXN0YXRlKSByZXR1cm5cblxuICAgIHN0YXRlLmlucHV0LnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJrZXlkb3duXCIsIHRoaXMuI2hhbmRsZUVkaXRLZXlEb3duKVxuICAgIHN0YXRlLmlucHV0LnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJibHVyXCIsIHRoaXMuI2hhbmRsZUVkaXRCbHVyKVxuICAgIHN0YXRlLmlucHV0LnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJpbnB1dFwiLCB0aGlzLiNoYW5kbGVFZGl0SW5wdXQpXG4gICAgc3RhdGUuZXJyb3I/LnJlbW92ZSgpXG4gICAgaWYgKHN0YXRlLm9yaWdpbmFsLmlzQ29ubmVjdGVkKSB7XG4gICAgICBzdGF0ZS5vcmlnaW5hbC5zdHlsZS5kaXNwbGF5ID0gXCJcIlxuICAgIH1cbiAgICBzdGF0ZS5yb3cuZWxlbWVudC5jbGFzc0xpc3QucmVtb3ZlKFwiZWRpdGluZ1wiLCBcImludmFsaWRcIilcbiAgICBzdGF0ZS5pbnB1dC5yZW1vdmUoKVxuICAgIHRoaXMuI2VkaXRpbmcgPSBudWxsXG4gIH1cblxuICAjY2FuY2VsRWRpdCgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuI2VkaXRpbmcpIHJldHVyblxuICAgIHRoaXMuI2VkaXRpbmcuc2V0dGxlZCA9IHRydWVcbiAgICB0aGlzLiNjbGVhbnVwRWRpdCgpXG4gIH1cblxuICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gIC8vIFNlYXJjaFxuICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbiAgI2NvbGxlY3RNYXRjaGVzKHJvb3Q6IEpzb25WYWx1ZSwgdGVybTogc3RyaW5nKTogU2VhcmNoTWF0Y2hbXSB7XG4gICAgY29uc3QgbmVlZGxlID0gdGVybS50b0xvd2VyQ2FzZSgpXG4gICAgY29uc3QgbWF0Y2hlczogU2VhcmNoTWF0Y2hbXSA9IFtdXG5cbiAgICBjb25zdCB2aXNpdCA9ICh2YWx1ZTogSnNvblZhbHVlLCBwb2ludGVyOiBzdHJpbmcsIGtleTogc3RyaW5nIHwgbnVsbCk6IHZvaWQgPT4ge1xuICAgICAgaWYgKGtleSAhPT0gbnVsbCAmJiBrZXkudG9Mb3dlckNhc2UoKS5pbmNsdWRlcyhuZWVkbGUpKSB7XG4gICAgICAgIG1hdGNoZXMucHVzaCh7IHBvaW50ZXIsIHNpZGU6IFwia2V5XCIgfSlcbiAgICAgIH1cblxuICAgICAgaWYgKGlzQ29udGFpbmVyKHZhbHVlKSkge1xuICAgICAgICBpZiAoQXJyYXkuaXNBcnJheSh2YWx1ZSkpIHtcbiAgICAgICAgICB2YWx1ZS5mb3JFYWNoKChjaGlsZCwgaW5kZXgpID0+IHtcbiAgICAgICAgICAgIHZpc2l0KGNoaWxkLCBjaGlsZFBvaW50ZXIocG9pbnRlciwgU3RyaW5nKGluZGV4KSksIFN0cmluZyhpbmRleCkpXG4gICAgICAgICAgfSlcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBmb3IgKGNvbnN0IFtjaGlsZEtleSwgY2hpbGRdIG9mIE9iamVjdC5lbnRyaWVzKHZhbHVlKSkge1xuICAgICAgICAgICAgdmlzaXQoY2hpbGQsIGNoaWxkUG9pbnRlcihwb2ludGVyLCBjaGlsZEtleSksIGNoaWxkS2V5KVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICByZXR1cm5cbiAgICAgIH1cblxuICAgICAgY29uc3QgdGV4dCA9IHR5cGVvZiB2YWx1ZSA9PT0gXCJzdHJpbmdcIiA/IHZhbHVlIDogU3RyaW5nKHZhbHVlKVxuICAgICAgaWYgKHRleHQudG9Mb3dlckNhc2UoKS5pbmNsdWRlcyhuZWVkbGUpKSB7XG4gICAgICAgIG1hdGNoZXMucHVzaCh7IHBvaW50ZXIsIHNpZGU6IFwidmFsdWVcIiB9KVxuICAgICAgfVxuICAgIH1cblxuICAgIHZpc2l0KHJvb3QsIFwiXCIsIG51bGwpXG4gICAgcmV0dXJuIG1hdGNoZXNcbiAgfVxuXG4gICNoaWdobGlnaHRNYXRjaChtYXRjaDogU2VhcmNoTWF0Y2gpOiB2b2lkIHtcbiAgICBjb25zdCByb3cgPSB0aGlzLiNyb3dzLmdldChtYXRjaC5wb2ludGVyKVxuICAgIGlmICghcm93KSByZXR1cm5cbiAgICBjb25zdCBlbGVtZW50ID0gbWF0Y2guc2lkZSA9PT0gXCJrZXlcIiA/IHJvdy5rZXlFbGVtZW50IDogcm93LnZhbHVlRWxlbWVudFxuICAgIGVsZW1lbnQ/LmNsYXNzTGlzdC5hZGQoXCJtYXRjaFwiKVxuICB9XG5cbiAgI2NsZWFySGlnaGxpZ2h0cygpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IHJvdyBvZiB0aGlzLiNyb3dzLnZhbHVlcygpKSB7XG4gICAgICByb3cua2V5RWxlbWVudD8uY2xhc3NMaXN0LnJlbW92ZShcIm1hdGNoXCIsIFwiY3VycmVudC1tYXRjaFwiKVxuICAgICAgcm93LnZhbHVlRWxlbWVudD8uY2xhc3NMaXN0LnJlbW92ZShcIm1hdGNoXCIsIFwiY3VycmVudC1tYXRjaFwiKVxuICAgIH1cbiAgfVxuXG4gICN1cGRhdGVDdXJyZW50TWF0Y2goc2Nyb2xsOiBib29sZWFuKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCByb3cgb2YgdGhpcy4jcm93cy52YWx1ZXMoKSkge1xuICAgICAgcm93LmtleUVsZW1lbnQ/LmNsYXNzTGlzdC5yZW1vdmUoXCJjdXJyZW50LW1hdGNoXCIpXG4gICAgICByb3cudmFsdWVFbGVtZW50Py5jbGFzc0xpc3QucmVtb3ZlKFwiY3VycmVudC1tYXRjaFwiKVxuICAgIH1cblxuICAgIGNvbnN0IG1hdGNoID0gdGhpcy4jc2VhcmNoTWF0Y2hlc1t0aGlzLiNjdXJyZW50TWF0Y2hdXG4gICAgaWYgKCFtYXRjaCkgcmV0dXJuXG4gICAgY29uc3Qgcm93ID0gdGhpcy4jcm93cy5nZXQobWF0Y2gucG9pbnRlcilcbiAgICBpZiAoIXJvdykgcmV0dXJuXG4gICAgY29uc3QgZWxlbWVudCA9IG1hdGNoLnNpZGUgPT09IFwia2V5XCIgPyByb3cua2V5RWxlbWVudCA6IHJvdy52YWx1ZUVsZW1lbnRcbiAgICBpZiAoIWVsZW1lbnQpIHJldHVyblxuXG4gICAgZWxlbWVudC5jbGFzc0xpc3QuYWRkKFwiY3VycmVudC1tYXRjaFwiKVxuICAgIGlmIChzY3JvbGwgJiYgdHlwZW9mIGVsZW1lbnQuc2Nyb2xsSW50b1ZpZXcgPT09IFwiZnVuY3Rpb25cIikge1xuICAgICAgZWxlbWVudC5zY3JvbGxJbnRvVmlldyh7IGJsb2NrOiBcImNlbnRlclwiLCBiZWhhdmlvcjogXCJzbW9vdGhcIiB9KVxuICAgIH1cbiAgfVxuXG4gICNwb2ludEV4aXN0cyhwb2ludGVyOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy4jcm9vdCA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZmFsc2VcbiAgICB0cnkge1xuICAgICAgZ2V0QXQodGhpcy4jcm9vdCwgcG9pbnRlcilcbiAgICAgIHJldHVybiB0cnVlXG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gZmFsc2VcbiAgICB9XG4gIH1cbn1cbiIsICIvKiBcbiAgLS1iYXNlMDA6IERlZmF1bHQgQmFja2dyb3VuZCBcbiAgLS1iYXNlMDE6IExpZ2h0ZXIgQmFja2dyb3VuZCAoVXNlZCBmb3Igc3RhdHVzIGJhcnMsIGxpbmUgbnVtYmVyIGFuZCBmb2xkaW5nIG1hcmtzKVxuICAtLWJhc2UwMjogU2VsZWN0aW9uIEJhY2tncm91bmRcbiAgLS1iYXNlMDM6IENvbW1lbnRzLCBJbnZpc2libGVzLCBMaW5lIEhpZ2hsaWdodGluZyBcbiAgLS1iYXNlMDQ6IERhcmsgRm9yZWdyb3VuZCAoVXNlZCBmb3Igc3RhdHVzIGJhcnMpIFxuICAtLWJhc2UwNTogRGVmYXVsdCBGb3JlZ3JvdW5kLCBDYXJldCwgRGVsaW1pdGVycywgT3BlcmF0b3JzIFxuICAtLWJhc2UwNjogTGlnaHQgRm9yZWdyb3VuZCAoTm90IG9mdGVuIHVzZWQpIFxuICAtLWJhc2UwNzogTGlnaHQgQmFja2dyb3VuZCAoTm90IG9mdGVuIHVzZWQpIFxuICAtLWJhc2UwODogVmFyaWFibGVzLCBYTUwgVGFncywgTWFya3VwIExpbmsgVGV4dCwgTWFya3VwIExpc3RzLCBEaWZmIERlbGV0ZWQgXG4gIC0tYmFzZTA5OiBJbnRlZ2VycywgQm9vbGVhbiwgQ29uc3RhbnRzLCBYTUwgQXR0cmlidXRlcywgTWFya3VwIExpbmsgVXJsIFxuICAtLWJhc2UwQTogQ2xhc3NlcywgTWFya3VwIEJvbGQsIFNlYXJjaCBUZXh0IEJhY2tncm91bmQgXG4gIC0tYmFzZTBCOiBTdHJpbmdzLCBJbmhlcml0ZWQgQ2xhc3MsIE1hcmt1cCBDb2RlLCBEaWZmIEluc2VydGVkIFxuICAtLWJhc2UwQzogU3VwcG9ydCwgUmVndWxhciBFeHByZXNzaW9ucywgRXNjYXBlIENoYXJhY3RlcnMsIE1hcmt1cCBRdW90ZXMgXG4gIC0tYmFzZTBEOiBGdW5jdGlvbnMsIE1ldGhvZHMsIEF0dHJpYnV0ZSBJRHMsIEhlYWRpbmdzIFxuICAtLWJhc2UwRTogS2V5d29yZHMsIFN0b3JhZ2UsIFNlbGVjdG9yLCBNYXJrdXAgSXRhbGljLCBEaWZmIENoYW5nZWQgXG4gIC0tYmFzZTBGOiBEZXByZWNhdGVkLCBPcGVuaW5nL0Nsb3NpbmcgRW1iZWRkZWQgTGFuZ3VhZ2UgVGFncywgZS5nLiA8P3BocCA/PiBcbiovXG5cbi8qIHNvdXJjZTogaHR0cHM6Ly9naXRodWIuY29tL2dhbW1vbnMvYmFzZTE2LW9ic2lkaWFuICovXG5jb25zdCB0aGVtZXM6IFJlY29yZDxzdHJpbmcsIHN0cmluZ1tdPiA9IHtcbiAgYXBhdGh5OiBbXG4gICAgXCIjMDMxYTE2XCIsXG4gICAgXCIjMGIzNDJkXCIsXG4gICAgXCIjMTg0ZTQ1XCIsXG4gICAgXCIjMmI2ODVlXCIsXG4gICAgXCIjNWY5YzkyXCIsXG4gICAgXCIjODFiNWFjXCIsXG4gICAgXCIjYTdjZWM4XCIsXG4gICAgXCIjZDJlN2U0XCIsXG4gICAgXCIjM2U5Njg4XCIsXG4gICAgXCIjM2U3OTk2XCIsXG4gICAgXCIjM2U0Yzk2XCIsXG4gICAgXCIjODgzZTk2XCIsXG4gICAgXCIjOTYzZTRjXCIsXG4gICAgXCIjOTY4ODNlXCIsXG4gICAgXCIjNGM5NjNlXCIsXG4gICAgXCIjM2U5NjViXCIsXG4gIF0sXG4gIGFzaGVzOiBbXG4gICAgXCIjMWMyMDIzXCIsXG4gICAgXCIjMzkzZjQ1XCIsXG4gICAgXCIjNTY1ZTY1XCIsXG4gICAgXCIjNzQ3Yzg0XCIsXG4gICAgXCIjYWRiM2JhXCIsXG4gICAgXCIjYzdjY2QxXCIsXG4gICAgXCIjZGZlMmU1XCIsXG4gICAgXCIjZjNmNGY1XCIsXG4gICAgXCIjYzdhZTk1XCIsXG4gICAgXCIjYzdjNzk1XCIsXG4gICAgXCIjYWVjNzk1XCIsXG4gICAgXCIjOTVjN2FlXCIsXG4gICAgXCIjOTVhZWM3XCIsXG4gICAgXCIjYWU5NWM3XCIsXG4gICAgXCIjYzc5NWFlXCIsXG4gICAgXCIjYzc5NTk1XCIsXG4gIF0sXG4gIFwiYXRlbGllci1kdW5lLWxpZ2h0XCI6IFtcbiAgICBcIiNmZWZiZWNcIixcbiAgICBcIiNlOGU0Y2ZcIixcbiAgICBcIiNhNmEyOGNcIixcbiAgICBcIiM5OTk1ODBcIixcbiAgICBcIiM3ZDdhNjhcIixcbiAgICBcIiM2ZTZiNWVcIixcbiAgICBcIiMyOTI4MjRcIixcbiAgICBcIiMyMDIwMWRcIixcbiAgICBcIiNkNzM3MzdcIixcbiAgICBcIiNiNjU2MTFcIixcbiAgICBcIiNhZTk1MTNcIixcbiAgICBcIiM2MGFjMzlcIixcbiAgICBcIiMxZmFkODNcIixcbiAgICBcIiM2Njg0ZTFcIixcbiAgICBcIiNiODU0ZDRcIixcbiAgICBcIiNkNDM1NTJcIixcbiAgXSxcbiAgXCJhdGVsaWVyLWR1bmVcIjogW1xuICAgIFwiIzIwMjAxZFwiLFxuICAgIFwiIzI5MjgyNFwiLFxuICAgIFwiIzZlNmI1ZVwiLFxuICAgIFwiIzdkN2E2OFwiLFxuICAgIFwiIzk5OTU4MFwiLFxuICAgIFwiI2E2YTI4Y1wiLFxuICAgIFwiI2U4ZTRjZlwiLFxuICAgIFwiI2ZlZmJlY1wiLFxuICAgIFwiI2Q3MzczN1wiLFxuICAgIFwiI2I2NTYxMVwiLFxuICAgIFwiI2FlOTUxM1wiLFxuICAgIFwiIzYwYWMzOVwiLFxuICAgIFwiIzFmYWQ4M1wiLFxuICAgIFwiIzY2ODRlMVwiLFxuICAgIFwiI2I4NTRkNFwiLFxuICAgIFwiI2Q0MzU1MlwiLFxuICBdLFxuICBhdGxhczogW1xuICAgIFwiIzAwMjYzNVwiLFxuICAgIFwiIzAwMzg0ZFwiLFxuICAgIFwiIzUxN2Y4ZFwiLFxuICAgIFwiIzZjOGI5MVwiLFxuICAgIFwiIzg2OTY5NlwiLFxuICAgIFwiI2ExYTE5YVwiLFxuICAgIFwiI2U2ZTZkY1wiLFxuICAgIFwiI2ZhZmFmOFwiLFxuICAgIFwiI2ZmNWE2N1wiLFxuICAgIFwiI2YwOGU0OFwiLFxuICAgIFwiI2ZmY2MxYlwiLFxuICAgIFwiIzdmYzA2ZVwiLFxuICAgIFwiIzE0NzQ3ZVwiLFxuICAgIFwiIzVkZDdiOVwiLFxuICAgIFwiIzlhNzBhNFwiLFxuICAgIFwiI2M0MzA2MFwiLFxuICBdLFxuICBiZXNwaW46IFtcbiAgICBcIiMyODIxMWNcIixcbiAgICBcIiMzNjMxMmVcIixcbiAgICBcIiM1ZTVkNWNcIixcbiAgICBcIiM2NjY2NjZcIixcbiAgICBcIiM3OTc5NzdcIixcbiAgICBcIiM4YTg5ODZcIixcbiAgICBcIiM5ZDliOTdcIixcbiAgICBcIiNiYWFlOWVcIixcbiAgICBcIiNjZjZhNGNcIixcbiAgICBcIiNjZjdkMzRcIixcbiAgICBcIiNmOWVlOThcIixcbiAgICBcIiM1NGJlMGRcIixcbiAgICBcIiNhZmM0ZGJcIixcbiAgICBcIiM1ZWE2ZWFcIixcbiAgICBcIiM5Yjg1OWRcIixcbiAgICBcIiM5MzcxMjFcIixcbiAgXSxcbiAgXCJibGFjay1tZXRhbFwiOiBbXG4gICAgXCIjMDAwMDAwXCIsXG4gICAgXCIjMTIxMjEyXCIsXG4gICAgXCIjMjIyMjIyXCIsXG4gICAgXCIjMzMzMzMzXCIsXG4gICAgXCIjOTk5OTk5XCIsXG4gICAgXCIjYzFjMWMxXCIsXG4gICAgXCIjOTk5OTk5XCIsXG4gICAgXCIjYzFjMWMxXCIsXG4gICAgXCIjNWY4Nzg3XCIsXG4gICAgXCIjYWFhYWFhXCIsXG4gICAgXCIjYTA2NjY2XCIsXG4gICAgXCIjZGQ5OTk5XCIsXG4gICAgXCIjYWFhYWFhXCIsXG4gICAgXCIjODg4ODg4XCIsXG4gICAgXCIjOTk5OTk5XCIsXG4gICAgXCIjNDQ0NDQ0XCIsXG4gIF0sXG4gIGJyZXdlcjogW1xuICAgIFwiIzBjMGQwZVwiLFxuICAgIFwiIzJlMmYzMFwiLFxuICAgIFwiIzUxNTI1M1wiLFxuICAgIFwiIzczNzQ3NVwiLFxuICAgIFwiIzk1OTY5N1wiLFxuICAgIFwiI2I3YjhiOVwiLFxuICAgIFwiI2RhZGJkY1wiLFxuICAgIFwiI2ZjZmRmZVwiLFxuICAgIFwiI2UzMWExY1wiLFxuICAgIFwiI2U2NTUwZFwiLFxuICAgIFwiI2RjYTA2MFwiLFxuICAgIFwiIzMxYTM1NFwiLFxuICAgIFwiIzgwYjFkM1wiLFxuICAgIFwiIzMxODJiZFwiLFxuICAgIFwiIzc1NmJiMVwiLFxuICAgIFwiI2IxNTkyOFwiLFxuICBdLFxuICBicmlnaHQ6IFtcbiAgICBcIiMwMDAwMDBcIixcbiAgICBcIiMzMDMwMzBcIixcbiAgICBcIiM1MDUwNTBcIixcbiAgICBcIiNiMGIwYjBcIixcbiAgICBcIiNkMGQwZDBcIixcbiAgICBcIiNlMGUwZTBcIixcbiAgICBcIiNmNWY1ZjVcIixcbiAgICBcIiNmZmZmZmZcIixcbiAgICBcIiNmYjAxMjBcIixcbiAgICBcIiNmYzZkMjRcIixcbiAgICBcIiNmZGEzMzFcIixcbiAgICBcIiNhMWM2NTlcIixcbiAgICBcIiM3NmM3YjdcIixcbiAgICBcIiM2ZmIzZDJcIixcbiAgICBcIiNkMzgxYzNcIixcbiAgICBcIiNiZTY0M2NcIixcbiAgXSxcbiAgYnJvZ3JhbW1lcjogW1xuICAgIFwiIzFmMWYxZlwiLFxuICAgIFwiI2Y4MTExOFwiLFxuICAgIFwiIzJkYzU1ZVwiLFxuICAgIFwiI2VjYmEwZlwiLFxuICAgIFwiIzJhODRkMlwiLFxuICAgIFwiIzRlNWFiN1wiLFxuICAgIFwiIzEwODFkNlwiLFxuICAgIFwiI2Q2ZGJlNVwiLFxuICAgIFwiI2Q2ZGJlNVwiLFxuICAgIFwiI2RlMzUyZVwiLFxuICAgIFwiIzFkZDM2MVwiLFxuICAgIFwiI2YzYmQwOVwiLFxuICAgIFwiIzEwODFkNlwiLFxuICAgIFwiIzUzNTBiOVwiLFxuICAgIFwiIzBmN2RkYlwiLFxuICAgIFwiI2ZmZmZmZlwiLFxuICBdLFxuICBcImJydXNodHJlZXMtZGFya1wiOiBbXG4gICAgXCIjNDg1ODY3XCIsXG4gICAgXCIjNWE2ZDdhXCIsXG4gICAgXCIjNmQ4MjhlXCIsXG4gICAgXCIjODI5OWExXCIsXG4gICAgXCIjOThhZmI1XCIsXG4gICAgXCIjYjBjNWM4XCIsXG4gICAgXCIjYzlkYmRjXCIsXG4gICAgXCIjZTNlZmVmXCIsXG4gICAgXCIjYjM4Njg2XCIsXG4gICAgXCIjZDhiYmEyXCIsXG4gICAgXCIjYWFiMzg2XCIsXG4gICAgXCIjODdiMzg2XCIsXG4gICAgXCIjODZiM2IzXCIsXG4gICAgXCIjODY4Y2IzXCIsXG4gICAgXCIjYjM4NmIyXCIsXG4gICAgXCIjYjM5ZjlmXCIsXG4gIF0sXG4gIGJydXNodHJlZXM6IFtcbiAgICBcIiNlM2VmZWZcIixcbiAgICBcIiNjOWRiZGNcIixcbiAgICBcIiNiMGM1YzhcIixcbiAgICBcIiM5OGFmYjVcIixcbiAgICBcIiM4Mjk5YTFcIixcbiAgICBcIiM2ZDgyOGVcIixcbiAgICBcIiM1YTZkN2FcIixcbiAgICBcIiM0ODU4NjdcIixcbiAgICBcIiNiMzg2ODZcIixcbiAgICBcIiNkOGJiYTJcIixcbiAgICBcIiNhYWIzODZcIixcbiAgICBcIiM4N2IzODZcIixcbiAgICBcIiM4NmIzYjNcIixcbiAgICBcIiM4NjhjYjNcIixcbiAgICBcIiNiMzg2YjJcIixcbiAgICBcIiNiMzlmOWZcIixcbiAgXSxcbiAgY2hhbGs6IFtcbiAgICBcIiMxNTE1MTVcIixcbiAgICBcIiMyMDIwMjBcIixcbiAgICBcIiMzMDMwMzBcIixcbiAgICBcIiM1MDUwNTBcIixcbiAgICBcIiNiMGIwYjBcIixcbiAgICBcIiNkMGQwZDBcIixcbiAgICBcIiNlMGUwZTBcIixcbiAgICBcIiNmNWY1ZjVcIixcbiAgICBcIiNmYjlmYjFcIixcbiAgICBcIiNlZGE5ODdcIixcbiAgICBcIiNkZGIyNmZcIixcbiAgICBcIiNhY2MyNjdcIixcbiAgICBcIiMxMmNmYzBcIixcbiAgICBcIiM2ZmMyZWZcIixcbiAgICBcIiNlMWEzZWVcIixcbiAgICBcIiNkZWFmOGZcIixcbiAgXSxcbiAgY2lyY3VzOiBbXG4gICAgXCIjMTkxOTE5XCIsXG4gICAgXCIjMjAyMDIwXCIsXG4gICAgXCIjMzAzMDMwXCIsXG4gICAgXCIjNWY1YTYwXCIsXG4gICAgXCIjNTA1MDUwXCIsXG4gICAgXCIjYTdhN2E3XCIsXG4gICAgXCIjODA4MDgwXCIsXG4gICAgXCIjZmZmZmZmXCIsXG4gICAgXCIjZGM2NTdkXCIsXG4gICAgXCIjNGJiMWE3XCIsXG4gICAgXCIjYzNiYTYzXCIsXG4gICAgXCIjODRiOTdjXCIsXG4gICAgXCIjNGJiMWE3XCIsXG4gICAgXCIjNjM5ZWU0XCIsXG4gICAgXCIjYjg4OGUyXCIsXG4gICAgXCIjYjg4OGUyXCIsXG4gIF0sXG4gIFwiY2xhc3NpYy1kYXJrXCI6IFtcbiAgICBcIiMxNTE1MTVcIixcbiAgICBcIiMyMDIwMjBcIixcbiAgICBcIiMzMDMwMzBcIixcbiAgICBcIiM1MDUwNTBcIixcbiAgICBcIiNiMGIwYjBcIixcbiAgICBcIiNkMGQwZDBcIixcbiAgICBcIiNlMGUwZTBcIixcbiAgICBcIiNmNWY1ZjVcIixcbiAgICBcIiNhYzQxNDJcIixcbiAgICBcIiNkMjg0NDVcIixcbiAgICBcIiNmNGJmNzVcIixcbiAgICBcIiM5MGE5NTlcIixcbiAgICBcIiM3NWI1YWFcIixcbiAgICBcIiM2YTlmYjVcIixcbiAgICBcIiNhYTc1OWZcIixcbiAgICBcIiM4ZjU1MzZcIixcbiAgXSxcbiAgXCJjbGFzc2ljLWxpZ2h0XCI6IFtcbiAgICBcIiNmNWY1ZjVcIixcbiAgICBcIiNlMGUwZTBcIixcbiAgICBcIiNkMGQwZDBcIixcbiAgICBcIiNiMGIwYjBcIixcbiAgICBcIiM1MDUwNTBcIixcbiAgICBcIiMzMDMwMzBcIixcbiAgICBcIiMyMDIwMjBcIixcbiAgICBcIiMxNTE1MTVcIixcbiAgICBcIiNhYzQxNDJcIixcbiAgICBcIiNkMjg0NDVcIixcbiAgICBcIiNmNGJmNzVcIixcbiAgICBcIiM5MGE5NTlcIixcbiAgICBcIiM3NWI1YWFcIixcbiAgICBcIiM2YTlmYjVcIixcbiAgICBcIiNhYTc1OWZcIixcbiAgICBcIiM4ZjU1MzZcIixcbiAgXSxcbiAgY29kZXNjaG9vbDogW1xuICAgIFwiIzIzMmMzMVwiLFxuICAgIFwiIzFjMzY1N1wiLFxuICAgIFwiIzJhMzQzYVwiLFxuICAgIFwiIzNmNDk0NFwiLFxuICAgIFwiIzg0ODk4Y1wiLFxuICAgIFwiIzllYTdhNlwiLFxuICAgIFwiI2E3Y2ZhM1wiLFxuICAgIFwiI2I1ZDhmNlwiLFxuICAgIFwiIzJhNTQ5MVwiLFxuICAgIFwiIzQzODIwZFwiLFxuICAgIFwiI2EwM2IxZVwiLFxuICAgIFwiIzIzNzk4NlwiLFxuICAgIFwiI2IwMmYzMFwiLFxuICAgIFwiIzQ4NGQ3OVwiLFxuICAgIFwiI2M1OTgyMFwiLFxuICAgIFwiI2M5ODM0NFwiLFxuICBdLFxuICBjdXBjYWtlOiBbXG4gICAgXCIjZmJmMWYyXCIsXG4gICAgXCIjZjJmMWY0XCIsXG4gICAgXCIjZDhkNWRkXCIsXG4gICAgXCIjYmZiOWM2XCIsXG4gICAgXCIjYTU5ZGFmXCIsXG4gICAgXCIjOGI4MTk4XCIsXG4gICAgXCIjNzI2NzdlXCIsXG4gICAgXCIjNTg1MDYyXCIsXG4gICAgXCIjZDU3ZTg1XCIsXG4gICAgXCIjZWJiNzkwXCIsXG4gICAgXCIjZGNiMTZjXCIsXG4gICAgXCIjYTNiMzY3XCIsXG4gICAgXCIjNjlhOWE3XCIsXG4gICAgXCIjNzI5N2I5XCIsXG4gICAgXCIjYmI5OWI0XCIsXG4gICAgXCIjYmFhNThjXCIsXG4gIF0sXG4gIGN1cGVydGlubzogW1xuICAgIFwiI2ZmZmZmZlwiLFxuICAgIFwiI2MwYzBjMFwiLFxuICAgIFwiI2MwYzBjMFwiLFxuICAgIFwiIzgwODA4MFwiLFxuICAgIFwiIzgwODA4MFwiLFxuICAgIFwiIzQwNDA0MFwiLFxuICAgIFwiIzQwNDA0MFwiLFxuICAgIFwiIzVlNWU1ZVwiLFxuICAgIFwiI2M0MWExNVwiLFxuICAgIFwiI2ViODUwMFwiLFxuICAgIFwiIzgyNmIyOFwiLFxuICAgIFwiIzAwNzQwMFwiLFxuICAgIFwiIzMxODQ5NVwiLFxuICAgIFwiIzAwMDBmZlwiLFxuICAgIFwiI2E5MGQ5MVwiLFxuICAgIFwiIzgyNmIyOFwiLFxuICBdLFxuICBkYXJjdWxhOiBbXG4gICAgXCIjMmIyYjJiXCIsXG4gICAgXCIjMzIzMjMyXCIsXG4gICAgXCIjMzIzMjMyXCIsXG4gICAgXCIjNjA2MzY2XCIsXG4gICAgXCIjYTRhM2EzXCIsXG4gICAgXCIjYTliN2M2XCIsXG4gICAgXCIjZmZjNjZkXCIsXG4gICAgXCIjZmZmZmZmXCIsXG4gICAgXCIjNGVhZGU1XCIsXG4gICAgXCIjNjg5NzU3XCIsXG4gICAgXCIjYmJiNTI5XCIsXG4gICAgXCIjNmE4NzU5XCIsXG4gICAgXCIjNjI5NzU1XCIsXG4gICAgXCIjOTg3NmFhXCIsXG4gICAgXCIjY2M3ODMyXCIsXG4gICAgXCIjODA4MDgwXCIsXG4gIF0sXG4gIGRhcmt0b290aDogW1xuICAgIFwiIzFkMjAyMVwiLFxuICAgIFwiIzMyMzAyZlwiLFxuICAgIFwiIzUwNDk0NVwiLFxuICAgIFwiIzY2NWM1NFwiLFxuICAgIFwiIzkyODM3NFwiLFxuICAgIFwiI2E4OTk4NFwiLFxuICAgIFwiI2Q1YzRhMVwiLFxuICAgIFwiI2ZkZjRjMVwiLFxuICAgIFwiI2ZiNTQzZlwiLFxuICAgIFwiI2ZlODYyNVwiLFxuICAgIFwiI2ZhYzAzYlwiLFxuICAgIFwiIzk1YzA4NVwiLFxuICAgIFwiIzhiYTU5YlwiLFxuICAgIFwiIzBkNjY3OFwiLFxuICAgIFwiIzhmNDY3M1wiLFxuICAgIFwiI2E4NzMyMlwiLFxuICBdLFxuICBcImRlZmF1bHQtZGFya1wiOiBbXG4gICAgXCIjMTgxODE4XCIsXG4gICAgXCIjMjgyODI4XCIsXG4gICAgXCIjMzgzODM4XCIsXG4gICAgXCIjNTg1ODU4XCIsXG4gICAgXCIjYjhiOGI4XCIsXG4gICAgXCIjZDhkOGQ4XCIsXG4gICAgXCIjZThlOGU4XCIsXG4gICAgXCIjZjhmOGY4XCIsXG4gICAgXCIjYWI0NjQyXCIsXG4gICAgXCIjZGM5NjU2XCIsXG4gICAgXCIjZjdjYTg4XCIsXG4gICAgXCIjYTFiNTZjXCIsXG4gICAgXCIjODZjMWI5XCIsXG4gICAgXCIjN2NhZmMyXCIsXG4gICAgXCIjYmE4YmFmXCIsXG4gICAgXCIjYTE2OTQ2XCIsXG4gIF0sXG4gIFwiZGVmYXVsdC1saWdodFwiOiBbXG4gICAgXCIjZmZmZmZmXCIsXG4gICAgXCIjZThlOGU4XCIsXG4gICAgXCIjZDhkOGQ4XCIsXG4gICAgXCIjYjhiOGI4XCIsXG4gICAgXCIjNTg1ODU4XCIsXG4gICAgXCIjMzgzODM4XCIsXG4gICAgXCIjMjgyODI4XCIsXG4gICAgXCIjMTgxODE4XCIsXG4gICAgXCIjYWI0NjQyXCIsXG4gICAgXCIjZGM5NjU2XCIsXG4gICAgXCIjYWI0NjQyXCIsXG4gICAgXCIjYTFiNTZjXCIsXG4gICAgXCIjODZjMWI5XCIsXG4gICAgXCIjN2NhZmMyXCIsXG4gICAgXCIjYmE4YmFmXCIsXG4gICAgXCIjYTE2OTQ2XCIsXG4gIF0sXG4gIGRyYWN1bGE6IFtcbiAgICBcIiMyODI5MzZcIixcbiAgICBcIiMzYTNjNGVcIixcbiAgICBcIiM0ZDRmNjhcIixcbiAgICBcIiM2MjY0ODNcIixcbiAgICBcIiM2MmQ2ZThcIixcbiAgICBcIiNlOWU5ZjRcIixcbiAgICBcIiNmMWYyZjhcIixcbiAgICBcIiNmN2Y3ZmJcIixcbiAgICBcIiNlYTUxYjJcIixcbiAgICBcIiNiNDViY2ZcIixcbiAgICBcIiMwMGY3NjlcIixcbiAgICBcIiNlYmZmODdcIixcbiAgICBcIiNhMWVmZTRcIixcbiAgICBcIiM2MmQ2ZThcIixcbiAgICBcIiNiNDViY2ZcIixcbiAgICBcIiMwMGY3NjlcIixcbiAgXSxcbiAgZWlnaHRpZXM6IFtcbiAgICBcIiMyZDJkMmRcIixcbiAgICBcIiMzOTM5MzlcIixcbiAgICBcIiM1MTUxNTFcIixcbiAgICBcIiM3NDczNjlcIixcbiAgICBcIiNhMDlmOTNcIixcbiAgICBcIiNkM2QwYzhcIixcbiAgICBcIiNlOGU2ZGZcIixcbiAgICBcIiNmMmYwZWNcIixcbiAgICBcIiNmMjc3N2FcIixcbiAgICBcIiNmOTkxNTdcIixcbiAgICBcIiNmZmNjNjZcIixcbiAgICBcIiM5OWNjOTlcIixcbiAgICBcIiM2NmNjY2NcIixcbiAgICBcIiM2Njk5Y2NcIixcbiAgICBcIiNjYzk5Y2NcIixcbiAgICBcIiNkMjdiNTNcIixcbiAgXSxcbiAgZW1iZXJzOiBbXG4gICAgXCIjMTYxMzBmXCIsXG4gICAgXCIjMmMyNjIwXCIsXG4gICAgXCIjNDMzYjMyXCIsXG4gICAgXCIjNWE1MDQ3XCIsXG4gICAgXCIjOGE4MDc1XCIsXG4gICAgXCIjYTM5YTkwXCIsXG4gICAgXCIjYmViNmFlXCIsXG4gICAgXCIjZGJkNmQxXCIsXG4gICAgXCIjODI2ZDU3XCIsXG4gICAgXCIjODI4MjU3XCIsXG4gICAgXCIjNmQ4MjU3XCIsXG4gICAgXCIjNTc4MjZkXCIsXG4gICAgXCIjNTc2ZDgyXCIsXG4gICAgXCIjNmQ1NzgyXCIsXG4gICAgXCIjODI1NzZkXCIsXG4gICAgXCIjODI1NzU3XCIsXG4gIF0sXG4gIGZsYXQ6IFtcbiAgICBcIiMyYzNlNTBcIixcbiAgICBcIiMzNDQ5NWVcIixcbiAgICBcIiM3ZjhjOGRcIixcbiAgICBcIiM5NWE1YTZcIixcbiAgICBcIiNiZGMzYzdcIixcbiAgICBcIiNlMGUwZTBcIixcbiAgICBcIiNmNWY1ZjVcIixcbiAgICBcIiNlY2YwZjFcIixcbiAgICBcIiNlNzRjM2NcIixcbiAgICBcIiNlNjdlMjJcIixcbiAgICBcIiNmMWM0MGZcIixcbiAgICBcIiMyZWNjNzFcIixcbiAgICBcIiMxYWJjOWNcIixcbiAgICBcIiMzNDk4ZGJcIixcbiAgICBcIiM5YjU5YjZcIixcbiAgICBcIiNiZTY0M2NcIixcbiAgXSxcbiAgXCJmcnVpdC1zb2RhXCI6IFtcbiAgICBcIiNmMWVjZjFcIixcbiAgICBcIiNlMGRlZTBcIixcbiAgICBcIiNkOGQ1ZDVcIixcbiAgICBcIiNiNWI0YjZcIixcbiAgICBcIiM5Nzk1OThcIixcbiAgICBcIiM1MTUxNTFcIixcbiAgICBcIiM0NzQ1NDVcIixcbiAgICBcIiMyZDJjMmNcIixcbiAgICBcIiNmZTNlMzFcIixcbiAgICBcIiNmZTZkMDhcIixcbiAgICBcIiNmN2UyMDNcIixcbiAgICBcIiM0N2Y3NGNcIixcbiAgICBcIiMwZjljZmRcIixcbiAgICBcIiMyOTMxZGZcIixcbiAgICBcIiM2MTFmY2VcIixcbiAgICBcIiNiMTZmNDBcIixcbiAgXSxcbiAgZ2l0aHViOiBbXG4gICAgXCIjZmZmZmZmXCIsXG4gICAgXCIjZjVmNWY1XCIsXG4gICAgXCIjYzhjOGZhXCIsXG4gICAgXCIjOTY5ODk2XCIsXG4gICAgXCIjZThlOGU4XCIsXG4gICAgXCIjMzMzMzMzXCIsXG4gICAgXCIjZmZmZmZmXCIsXG4gICAgXCIjOTY5ODk2XCIsXG4gICAgXCIjZWQ2YTQzXCIsXG4gICAgXCIjMDA4NmIzXCIsXG4gICAgXCIjNzk1ZGEzXCIsXG4gICAgXCIjMTgzNjkxXCIsXG4gICAgXCIjMTgzNjkxXCIsXG4gICAgXCIjNzk1ZGEzXCIsXG4gICAgXCIjYTcxZDVkXCIsXG4gICAgXCIjMzMzMzMzXCIsXG4gIF0sXG4gIFwiZ29vZ2xlLWRhcmtcIjogW1xuICAgIFwiIzFkMWYyMVwiLFxuICAgIFwiIzI4MmEyZVwiLFxuICAgIFwiIzM3M2I0MVwiLFxuICAgIFwiIzk2OTg5NlwiLFxuICAgIFwiI2I0YjdiNFwiLFxuICAgIFwiI2M1YzhjNlwiLFxuICAgIFwiI2UwZTBlMFwiLFxuICAgIFwiI2ZmZmZmZlwiLFxuICAgIFwiI2NjMzQyYlwiLFxuICAgIFwiI2Y5NmEzOFwiLFxuICAgIFwiI2ZiYTkyMlwiLFxuICAgIFwiIzE5ODg0NFwiLFxuICAgIFwiIzM5NzFlZFwiLFxuICAgIFwiIzM5NzFlZFwiLFxuICAgIFwiI2EzNmFjN1wiLFxuICAgIFwiIzM5NzFlZFwiLFxuICBdLFxuICBcImdvb2dsZS1saWdodFwiOiBbXG4gICAgXCIjZmZmZmZmXCIsXG4gICAgXCIjZTBlMGUwXCIsXG4gICAgXCIjYzVjOGM2XCIsXG4gICAgXCIjYjRiN2I0XCIsXG4gICAgXCIjOTY5ODk2XCIsXG4gICAgXCIjMzczYjQxXCIsXG4gICAgXCIjMjgyYTJlXCIsXG4gICAgXCIjMWQxZjIxXCIsXG4gICAgXCIjY2MzNDJiXCIsXG4gICAgXCIjZjk2YTM4XCIsXG4gICAgXCIjZmJhOTIyXCIsXG4gICAgXCIjMTk4ODQ0XCIsXG4gICAgXCIjMzk3MWVkXCIsXG4gICAgXCIjMzk3MWVkXCIsXG4gICAgXCIjYTM2YWM3XCIsXG4gICAgXCIjMzk3MWVkXCIsXG4gIF0sXG4gIFwiZ3JheXNjYWxlLWRhcmtcIjogW1xuICAgIFwiIzEwMTAxMFwiLFxuICAgIFwiIzI1MjUyNVwiLFxuICAgIFwiIzQ2NDY0NlwiLFxuICAgIFwiIzUyNTI1MlwiLFxuICAgIFwiI2FiYWJhYlwiLFxuICAgIFwiI2I5YjliOVwiLFxuICAgIFwiI2UzZTNlM1wiLFxuICAgIFwiI2Y3ZjdmN1wiLFxuICAgIFwiIzdjN2M3Y1wiLFxuICAgIFwiIzk5OTk5OVwiLFxuICAgIFwiI2EwYTBhMFwiLFxuICAgIFwiIzhlOGU4ZVwiLFxuICAgIFwiIzg2ODY4NlwiLFxuICAgIFwiIzY4Njg2OFwiLFxuICAgIFwiIzc0NzQ3NFwiLFxuICAgIFwiIzVlNWU1ZVwiLFxuICBdLFxuICBcImdyYXlzY2FsZS1saWdodFwiOiBbXG4gICAgXCIjZjdmN2Y3XCIsXG4gICAgXCIjZTNlM2UzXCIsXG4gICAgXCIjYjliOWI5XCIsXG4gICAgXCIjYWJhYmFiXCIsXG4gICAgXCIjNTI1MjUyXCIsXG4gICAgXCIjNDY0NjQ2XCIsXG4gICAgXCIjMjUyNTI1XCIsXG4gICAgXCIjMTAxMDEwXCIsXG4gICAgXCIjN2M3YzdjXCIsXG4gICAgXCIjOTk5OTk5XCIsXG4gICAgXCIjYTBhMGEwXCIsXG4gICAgXCIjOGU4ZThlXCIsXG4gICAgXCIjODY4Njg2XCIsXG4gICAgXCIjNjg2ODY4XCIsXG4gICAgXCIjNzQ3NDc0XCIsXG4gICAgXCIjNWU1ZTVlXCIsXG4gIF0sXG4gIGdyZWVuc2NyZWVuOiBbXG4gICAgXCIjMDAxMTAwXCIsXG4gICAgXCIjMDAzMzAwXCIsXG4gICAgXCIjMDA1NTAwXCIsXG4gICAgXCIjMDA3NzAwXCIsXG4gICAgXCIjMDA5OTAwXCIsXG4gICAgXCIjMDBiYjAwXCIsXG4gICAgXCIjMDBkZDAwXCIsXG4gICAgXCIjMDBmZjAwXCIsXG4gICAgXCIjMDA3NzAwXCIsXG4gICAgXCIjMDA5OTAwXCIsXG4gICAgXCIjMDA3NzAwXCIsXG4gICAgXCIjMDBiYjAwXCIsXG4gICAgXCIjMDA1NTAwXCIsXG4gICAgXCIjMDA5OTAwXCIsXG4gICAgXCIjMDBiYjAwXCIsXG4gICAgXCIjMDA1NTAwXCIsXG4gIF0sXG4gIFwiZ3J1dmJveC1kYXJrLWhhcmRcIjogW1xuICAgIFwiIzFkMjAyMVwiLFxuICAgIFwiIzNjMzgzNlwiLFxuICAgIFwiIzUwNDk0NVwiLFxuICAgIFwiIzY2NWM1NFwiLFxuICAgIFwiI2JkYWU5M1wiLFxuICAgIFwiI2Q1YzRhMVwiLFxuICAgIFwiI2ViZGJiMlwiLFxuICAgIFwiI2ZiZjFjN1wiLFxuICAgIFwiI2ZiNDkzNFwiLFxuICAgIFwiI2ZlODAxOVwiLFxuICAgIFwiI2ZhYmQyZlwiLFxuICAgIFwiI2I4YmIyNlwiLFxuICAgIFwiIzhlYzA3Y1wiLFxuICAgIFwiIzgzYTU5OFwiLFxuICAgIFwiI2QzODY5YlwiLFxuICAgIFwiI2Q2NWQwZVwiLFxuICBdLFxuICBcImdydXZib3gtbGlnaHQtaGFyZFwiOiBbXG4gICAgXCIjZjlmNWQ3XCIsXG4gICAgXCIjZWJkYmIyXCIsXG4gICAgXCIjZDVjNGExXCIsXG4gICAgXCIjYmRhZTkzXCIsXG4gICAgXCIjNjY1YzU0XCIsXG4gICAgXCIjNTA0OTQ1XCIsXG4gICAgXCIjM2MzODM2XCIsXG4gICAgXCIjMjgyODI4XCIsXG4gICAgXCIjOWQwMDA2XCIsXG4gICAgXCIjYWYzYTAzXCIsXG4gICAgXCIjYjU3NjE0XCIsXG4gICAgXCIjNzk3NDBlXCIsXG4gICAgXCIjNDI3YjU4XCIsXG4gICAgXCIjMDc2Njc4XCIsXG4gICAgXCIjOGYzZjcxXCIsXG4gICAgXCIjZDY1ZDBlXCIsXG4gIF0sXG4gIFwiaGFybW9uaWMtZGFya1wiOiBbXG4gICAgXCIjMGIxYzJjXCIsXG4gICAgXCIjMjIzYjU0XCIsXG4gICAgXCIjNDA1Yzc5XCIsXG4gICAgXCIjNjI3ZTk5XCIsXG4gICAgXCIjYWFiY2NlXCIsXG4gICAgXCIjY2JkNmUyXCIsXG4gICAgXCIjZTVlYmYxXCIsXG4gICAgXCIjZjdmOWZiXCIsXG4gICAgXCIjYmY4YjU2XCIsXG4gICAgXCIjYmZiZjU2XCIsXG4gICAgXCIjOGJiZjU2XCIsXG4gICAgXCIjNTZiZjhiXCIsXG4gICAgXCIjNTY4YmJmXCIsXG4gICAgXCIjOGI1NmJmXCIsXG4gICAgXCIjYmY1NjhiXCIsXG4gICAgXCIjYmY1NjU2XCIsXG4gIF0sXG4gIFwiaGFybW9uaWMtbGlnaHRcIjogW1xuICAgIFwiI2Y3ZjlmYlwiLFxuICAgIFwiI2U1ZWJmMVwiLFxuICAgIFwiI2NiZDZlMlwiLFxuICAgIFwiI2FhYmNjZVwiLFxuICAgIFwiIzYyN2U5OVwiLFxuICAgIFwiIzQwNWM3OVwiLFxuICAgIFwiIzIyM2I1NFwiLFxuICAgIFwiIzBiMWMyY1wiLFxuICAgIFwiI2JmOGI1NlwiLFxuICAgIFwiI2JmYmY1NlwiLFxuICAgIFwiIzhiYmY1NlwiLFxuICAgIFwiIzU2YmY4YlwiLFxuICAgIFwiIzU2OGJiZlwiLFxuICAgIFwiIzhiNTZiZlwiLFxuICAgIFwiI2JmNTY4YlwiLFxuICAgIFwiI2JmNTY1NlwiLFxuICBdLFxuICBcImhlZXRjaC1saWdodFwiOiBbXG4gICAgXCIjZmVmZmZmXCIsXG4gICAgXCIjMzkyNTUxXCIsXG4gICAgXCIjN2I2ZDhiXCIsXG4gICAgXCIjOWM5MmE4XCIsXG4gICAgXCIjZGRkNmU1XCIsXG4gICAgXCIjNWE0OTZlXCIsXG4gICAgXCIjNDcwNTQ2XCIsXG4gICAgXCIjMTkwMTM0XCIsXG4gICAgXCIjMjdkOWQ1XCIsXG4gICAgXCIjYmRiNmM1XCIsXG4gICAgXCIjNWJhMmI2XCIsXG4gICAgXCIjZjgwMDU5XCIsXG4gICAgXCIjYzMzNjc4XCIsXG4gICAgXCIjNDdmOWY1XCIsXG4gICAgXCIjYmQwMTUyXCIsXG4gICAgXCIjZGVkYWUyXCIsXG4gIF0sXG4gIGhlZXRjaDogW1xuICAgIFwiIzE5MDEzNFwiLFxuICAgIFwiIzM5MjU1MVwiLFxuICAgIFwiIzVhNDk2ZVwiLFxuICAgIFwiIzdiNmQ4YlwiLFxuICAgIFwiIzljOTJhOFwiLFxuICAgIFwiI2JkYjZjNVwiLFxuICAgIFwiI2RlZGFlMlwiLFxuICAgIFwiI2ZlZmZmZlwiLFxuICAgIFwiIzI3ZDlkNVwiLFxuICAgIFwiIzViYTJiNlwiLFxuICAgIFwiIzhmNmM5N1wiLFxuICAgIFwiI2MzMzY3OFwiLFxuICAgIFwiI2Y4MDA1OVwiLFxuICAgIFwiI2JkMDE1MlwiLFxuICAgIFwiIzgyMDM0Y1wiLFxuICAgIFwiIzQ3MDU0NlwiLFxuICBdLFxuICBoZWxpb3M6IFtcbiAgICBcIiMxZDIwMjFcIixcbiAgICBcIiMzODNjM2VcIixcbiAgICBcIiM1MzU4NWJcIixcbiAgICBcIiM2Zjc1NzlcIixcbiAgICBcIiNjZGNkY2RcIixcbiAgICBcIiNkNWQ1ZDVcIixcbiAgICBcIiNkZGRkZGRcIixcbiAgICBcIiNlNWU1ZTVcIixcbiAgICBcIiNkNzI2MzhcIixcbiAgICBcIiNlYjg0MTNcIixcbiAgICBcIiNmMTlkMWFcIixcbiAgICBcIiM4OGI5MmRcIixcbiAgICBcIiMxYmE1OTVcIixcbiAgICBcIiMxZThiYWNcIixcbiAgICBcIiNiZTQyNjRcIixcbiAgICBcIiNjODVlMGRcIixcbiAgXSxcbiAgaG9wc2NvdGNoOiBbXG4gICAgXCIjMzIyOTMxXCIsXG4gICAgXCIjNDMzYjQyXCIsXG4gICAgXCIjNWM1NDViXCIsXG4gICAgXCIjNzk3Mzc5XCIsXG4gICAgXCIjOTg5NDk4XCIsXG4gICAgXCIjYjliNWI4XCIsXG4gICAgXCIjZDVkM2Q1XCIsXG4gICAgXCIjZmZmZmZmXCIsXG4gICAgXCIjZGQ0NjRjXCIsXG4gICAgXCIjZmQ4YjE5XCIsXG4gICAgXCIjZmRjYzU5XCIsXG4gICAgXCIjOGZjMTNlXCIsXG4gICAgXCIjMTQ5YjkzXCIsXG4gICAgXCIjMTI5MGJmXCIsXG4gICAgXCIjYzg1ZTdjXCIsXG4gICAgXCIjYjMzNTA4XCIsXG4gIF0sXG4gIFwiaG9yaXpvbi1kYXJrXCI6IFtcbiAgICBcIiMxYzFlMjZcIixcbiAgICBcIiMyMzI1MzBcIixcbiAgICBcIiMyZTMwM2VcIixcbiAgICBcIiM2NzZhOGRcIixcbiAgICBcIiNjZWQxZDBcIixcbiAgICBcIiNjYmNlZDBcIixcbiAgICBcIiNkY2RmZTRcIixcbiAgICBcIiNlM2U2ZWVcIixcbiAgICBcIiNlOTNjNThcIixcbiAgICBcIiNlNThkN2RcIixcbiAgICBcIiNlZmI5OTNcIixcbiAgICBcIiNlZmFmOGVcIixcbiAgICBcIiMyNGE4YjRcIixcbiAgICBcIiNkZjUyNzNcIixcbiAgICBcIiNiMDcyZDFcIixcbiAgICBcIiNlNGEzODJcIixcbiAgXSxcbiAgXCJpYS1kYXJrXCI6IFtcbiAgICBcIiMxYTFhMWFcIixcbiAgICBcIiMyMjIyMjJcIixcbiAgICBcIiMxZDQxNGRcIixcbiAgICBcIiM3Njc2NzZcIixcbiAgICBcIiNiOGI4YjhcIixcbiAgICBcIiNjY2NjY2NcIixcbiAgICBcIiNlOGU4ZThcIixcbiAgICBcIiNmOGY4ZjhcIixcbiAgICBcIiNkODg1NjhcIixcbiAgICBcIiNkODY4NjhcIixcbiAgICBcIiNiOTkzNTNcIixcbiAgICBcIiM4M2E0NzFcIixcbiAgICBcIiM3YzljYWVcIixcbiAgICBcIiM4ZWNjZGRcIixcbiAgICBcIiNiOThlYjJcIixcbiAgICBcIiM4YjZjMzdcIixcbiAgXSxcbiAgXCJpYS1saWdodFwiOiBbXG4gICAgXCIjZjZmNmY2XCIsXG4gICAgXCIjZGVkZWRlXCIsXG4gICAgXCIjYmRlNWYyXCIsXG4gICAgXCIjODk4OTg5XCIsXG4gICAgXCIjNzY3Njc2XCIsXG4gICAgXCIjMTgxODE4XCIsXG4gICAgXCIjZThlOGU4XCIsXG4gICAgXCIjODk4OTg5XCIsXG4gICAgXCIjOWM1YTAyXCIsXG4gICAgXCIjYzQzZTE4XCIsXG4gICAgXCIjYzQ4MjE4XCIsXG4gICAgXCIjMzg3ODFjXCIsXG4gICAgXCIjMmQ2YmIxXCIsXG4gICAgXCIjNDhiYWMyXCIsXG4gICAgXCIjYTk0NTk4XCIsXG4gICAgXCIjOGI2YzM3XCIsXG4gIF0sXG4gIGljeTogW1xuICAgIFwiIzAyMTAxMlwiLFxuICAgIFwiIzAzMTYxOVwiLFxuICAgIFwiIzA0MWYyM1wiLFxuICAgIFwiIzA1MmUzNFwiLFxuICAgIFwiIzA2NDA0OFwiLFxuICAgIFwiIzA5NWI2N1wiLFxuICAgIFwiIzBjN2M4Y1wiLFxuICAgIFwiIzEwOWNiMFwiLFxuICAgIFwiIzE2YzFkOVwiLFxuICAgIFwiI2IzZWJmMlwiLFxuICAgIFwiIzgwZGVlYVwiLFxuICAgIFwiIzRkZDBlMVwiLFxuICAgIFwiIzI2YzZkYVwiLFxuICAgIFwiIzAwYmNkNFwiLFxuICAgIFwiIzAwYWNjMVwiLFxuICAgIFwiIzAwOTdhN1wiLFxuICBdLFxuICBpc290b3BlOiBbXG4gICAgXCIjMDAwMDAwXCIsXG4gICAgXCIjNDA0MDQwXCIsXG4gICAgXCIjNjA2MDYwXCIsXG4gICAgXCIjODA4MDgwXCIsXG4gICAgXCIjYzBjMGMwXCIsXG4gICAgXCIjZDBkMGQwXCIsXG4gICAgXCIjZTBlMGUwXCIsXG4gICAgXCIjZmZmZmZmXCIsXG4gICAgXCIjZmYwMDAwXCIsXG4gICAgXCIjZmY5OTAwXCIsXG4gICAgXCIjZmYwMDk5XCIsXG4gICAgXCIjMzNmZjAwXCIsXG4gICAgXCIjMDBmZmZmXCIsXG4gICAgXCIjMDA2NmZmXCIsXG4gICAgXCIjY2MwMGZmXCIsXG4gICAgXCIjMzMwMGZmXCIsXG4gIF0sXG4gIG1hY2ludG9zaDogW1xuICAgIFwiIzAwMDAwMFwiLFxuICAgIFwiIzQwNDA0MFwiLFxuICAgIFwiIzQwNDA0MFwiLFxuICAgIFwiIzgwODA4MFwiLFxuICAgIFwiIzgwODA4MFwiLFxuICAgIFwiI2MwYzBjMFwiLFxuICAgIFwiI2MwYzBjMFwiLFxuICAgIFwiI2ZmZmZmZlwiLFxuICAgIFwiI2RkMDkwN1wiLFxuICAgIFwiI2ZmNjQwM1wiLFxuICAgIFwiI2ZiZjMwNVwiLFxuICAgIFwiIzFmYjcxNFwiLFxuICAgIFwiIzAyYWJlYVwiLFxuICAgIFwiIzAwMDBkM1wiLFxuICAgIFwiIzQ3MDBhNVwiLFxuICAgIFwiIzkwNzEzYVwiLFxuICBdLFxuICBtYXJyYWtlc2g6IFtcbiAgICBcIiMyMDE2MDJcIixcbiAgICBcIiMzMDJlMDBcIixcbiAgICBcIiM1ZjViMTdcIixcbiAgICBcIiM2YzY4MjNcIixcbiAgICBcIiM4NjgxM2JcIixcbiAgICBcIiM5NDhlNDhcIixcbiAgICBcIiNjY2MzN2FcIixcbiAgICBcIiNmYWYwYTVcIixcbiAgICBcIiNjMzUzNTlcIixcbiAgICBcIiNiMzYxNDRcIixcbiAgICBcIiNhODgzMzlcIixcbiAgICBcIiMxODk3NGVcIixcbiAgICBcIiM3NWE3MzhcIixcbiAgICBcIiM0NzdjYTFcIixcbiAgICBcIiM4ODY4YjNcIixcbiAgICBcIiNiMzU4OGVcIixcbiAgXSxcbiAgbWF0ZXJpYTogW1xuICAgIFwiIzI2MzIzOFwiLFxuICAgIFwiIzJjMzkzZlwiLFxuICAgIFwiIzM3NDc0ZlwiLFxuICAgIFwiIzcwNzg4MFwiLFxuICAgIFwiI2M5Y2NkM1wiLFxuICAgIFwiI2NkZDNkZVwiLFxuICAgIFwiI2Q1ZGJlNVwiLFxuICAgIFwiI2ZmZmZmZlwiLFxuICAgIFwiI2VjNWY2N1wiLFxuICAgIFwiI2VhOTU2MFwiLFxuICAgIFwiI2ZmY2MwMFwiLFxuICAgIFwiIzhiZDY0OVwiLFxuICAgIFwiIzgwY2JjNFwiLFxuICAgIFwiIzg5ZGRmZlwiLFxuICAgIFwiIzgyYWFmZlwiLFxuICAgIFwiI2VjNWY2N1wiLFxuICBdLFxuICBcIm1hdGVyaWFsLWxpZ2h0ZXJcIjogW1xuICAgIFwiI2ZhZmFmYVwiLFxuICAgIFwiI2U3ZWFlY1wiLFxuICAgIFwiI2NjZWFlN1wiLFxuICAgIFwiI2NjZDdkYVwiLFxuICAgIFwiIzg3OTZiMFwiLFxuICAgIFwiIzgwY2JjNFwiLFxuICAgIFwiIzgwY2JjNFwiLFxuICAgIFwiIzY2NjY2NlwiLFxuICAgIFwiI2ZmNTM3MFwiLFxuICAgIFwiI2Y3NmQ0N1wiLFxuICAgIFwiI2ZmYjYyY1wiLFxuICAgIFwiIzkxYjg1OVwiLFxuICAgIFwiIzM5YWRiNVwiLFxuICAgIFwiIzYxODJiOFwiLFxuICAgIFwiIzdjNGRmZlwiLFxuICAgIFwiI2U1MzkzNVwiLFxuICBdLFxuICBtYXRlcmlhbDogW1xuICAgIFwiIzI2MzIzOFwiLFxuICAgIFwiIzJlM2M0M1wiLFxuICAgIFwiIzMxNDU0OVwiLFxuICAgIFwiIzU0NmU3YVwiLFxuICAgIFwiI2IyY2NkNlwiLFxuICAgIFwiI2VlZmZmZlwiLFxuICAgIFwiI2VlZmZmZlwiLFxuICAgIFwiI2ZmZmZmZlwiLFxuICAgIFwiI2YwNzE3OFwiLFxuICAgIFwiI2Y3OGM2Y1wiLFxuICAgIFwiI2ZmY2I2YlwiLFxuICAgIFwiI2MzZTg4ZFwiLFxuICAgIFwiIzg5ZGRmZlwiLFxuICAgIFwiIzgyYWFmZlwiLFxuICAgIFwiI2M3OTJlYVwiLFxuICAgIFwiI2ZmNTM3MFwiLFxuICBdLFxuICBcIm1lbGxvdy1wdXJwbGVcIjogW1xuICAgIFwiIzFlMDUyOFwiLFxuICAgIFwiIzFhMDkyZFwiLFxuICAgIFwiIzMzMTM1NFwiLFxuICAgIFwiIzMyMGY1NVwiLFxuICAgIFwiIzg3MzU4MlwiLFxuICAgIFwiI2ZmZWVmZlwiLFxuICAgIFwiI2ZmZWVmZlwiLFxuICAgIFwiI2Y4YzBmZlwiLFxuICAgIFwiIzAwZDllOVwiLFxuICAgIFwiI2FhMDBhM1wiLFxuICAgIFwiIzk1NWFlN1wiLFxuICAgIFwiIzA1Y2IwZFwiLFxuICAgIFwiI2I5MDBiMVwiLFxuICAgIFwiIzU1MDA2OFwiLFxuICAgIFwiIzg5OTFiYlwiLFxuICAgIFwiIzRkNmZmZlwiLFxuICBdLFxuICBcIm1leGljby1saWdodFwiOiBbXG4gICAgXCIjZjhmOGY4XCIsXG4gICAgXCIjZThlOGU4XCIsXG4gICAgXCIjZDhkOGQ4XCIsXG4gICAgXCIjYjhiOGI4XCIsXG4gICAgXCIjNTg1ODU4XCIsXG4gICAgXCIjMzgzODM4XCIsXG4gICAgXCIjMjgyODI4XCIsXG4gICAgXCIjMTgxODE4XCIsXG4gICAgXCIjYWI0NjQyXCIsXG4gICAgXCIjZGM5NjU2XCIsXG4gICAgXCIjZjc5YTBlXCIsXG4gICAgXCIjNTM4OTQ3XCIsXG4gICAgXCIjNGI4MDkzXCIsXG4gICAgXCIjN2NhZmMyXCIsXG4gICAgXCIjOTY2MDllXCIsXG4gICAgXCIjYTE2OTQ2XCIsXG4gIF0sXG4gIG1vY2hhOiBbXG4gICAgXCIjM2IzMjI4XCIsXG4gICAgXCIjNTM0NjM2XCIsXG4gICAgXCIjNjQ1MjQwXCIsXG4gICAgXCIjN2U3MDVhXCIsXG4gICAgXCIjYjhhZmFkXCIsXG4gICAgXCIjZDBjOGM2XCIsXG4gICAgXCIjZTllMWRkXCIsXG4gICAgXCIjZjVlZWViXCIsXG4gICAgXCIjY2I2MDc3XCIsXG4gICAgXCIjZDI4YjcxXCIsXG4gICAgXCIjZjRiYzg3XCIsXG4gICAgXCIjYmViNTViXCIsXG4gICAgXCIjN2JiZGE0XCIsXG4gICAgXCIjOGFiM2I1XCIsXG4gICAgXCIjYTg5YmI5XCIsXG4gICAgXCIjYmI5NTg0XCIsXG4gIF0sXG4gIG1vbm9rYWk6IFtcbiAgICBcIiMyNzI4MjJcIixcbiAgICBcIiMzODM4MzBcIixcbiAgICBcIiM0OTQ4M2VcIixcbiAgICBcIiM3NTcxNWVcIixcbiAgICBcIiNhNTlmODVcIixcbiAgICBcIiNmOGY4ZjJcIixcbiAgICBcIiNmNWY0ZjFcIixcbiAgICBcIiNmOWY4ZjVcIixcbiAgICBcIiNmOTI2NzJcIixcbiAgICBcIiNmZDk3MWZcIixcbiAgICBcIiNmNGJmNzVcIixcbiAgICBcIiNhNmUyMmVcIixcbiAgICBcIiNhMWVmZTRcIixcbiAgICBcIiM2NmQ5ZWZcIixcbiAgICBcIiNhZTgxZmZcIixcbiAgICBcIiNjYzY2MzNcIixcbiAgXSxcbiAgbm9yZDogW1xuICAgIFwiIzJlMzQ0MFwiLFxuICAgIFwiIzNiNDI1MlwiLFxuICAgIFwiIzQzNGM1ZVwiLFxuICAgIFwiIzRjNTY2YVwiLFxuICAgIFwiI2Q4ZGVlOVwiLFxuICAgIFwiI2U1ZTlmMFwiLFxuICAgIFwiI2VjZWZmNFwiLFxuICAgIFwiIzhmYmNiYlwiLFxuICAgIFwiIzg4YzBkMFwiLFxuICAgIFwiIzgxYTFjMVwiLFxuICAgIFwiIzVlODFhY1wiLFxuICAgIFwiI2JmNjE2YVwiLFxuICAgIFwiI2QwODc3MFwiLFxuICAgIFwiI2ViY2I4YlwiLFxuICAgIFwiI2EzYmU4Y1wiLFxuICAgIFwiI2I0OGVhZFwiLFxuICBdLFxuICBvY2VhbjogW1xuICAgIFwiIzJiMzAzYlwiLFxuICAgIFwiIzM0M2Q0NlwiLFxuICAgIFwiIzRmNWI2NlwiLFxuICAgIFwiIzY1NzM3ZVwiLFxuICAgIFwiI2E3YWRiYVwiLFxuICAgIFwiI2MwYzVjZVwiLFxuICAgIFwiI2RmZTFlOFwiLFxuICAgIFwiI2VmZjFmNVwiLFxuICAgIFwiI2JmNjE2YVwiLFxuICAgIFwiI2QwODc3MFwiLFxuICAgIFwiI2ViY2I4YlwiLFxuICAgIFwiI2EzYmU4Y1wiLFxuICAgIFwiIzk2YjViNFwiLFxuICAgIFwiIzhmYTFiM1wiLFxuICAgIFwiI2I0OGVhZFwiLFxuICAgIFwiI2FiNzk2N1wiLFxuICBdLFxuICBcIm9uZS1saWdodFwiOiBbXG4gICAgXCIjZmFmYWZhXCIsXG4gICAgXCIjZjBmMGYxXCIsXG4gICAgXCIjZTVlNWU2XCIsXG4gICAgXCIjYTBhMWE3XCIsXG4gICAgXCIjNjk2Yzc3XCIsXG4gICAgXCIjMzgzYTQyXCIsXG4gICAgXCIjMjAyMjI3XCIsXG4gICAgXCIjMDkwYTBiXCIsXG4gICAgXCIjY2ExMjQzXCIsXG4gICAgXCIjZDc1ZjAwXCIsXG4gICAgXCIjYzE4NDAxXCIsXG4gICAgXCIjNTBhMTRmXCIsXG4gICAgXCIjMDE4NGJjXCIsXG4gICAgXCIjNDA3OGYyXCIsXG4gICAgXCIjYTYyNmE0XCIsXG4gICAgXCIjOTg2ODAxXCIsXG4gIF0sXG4gIG9uZWRhcms6IFtcbiAgICBcIiMyODJjMzRcIixcbiAgICBcIiMzNTNiNDVcIixcbiAgICBcIiMzZTQ0NTFcIixcbiAgICBcIiM1NDU4NjJcIixcbiAgICBcIiM1NjVjNjRcIixcbiAgICBcIiNhYmIyYmZcIixcbiAgICBcIiNiNmJkY2FcIixcbiAgICBcIiNjOGNjZDRcIixcbiAgICBcIiNlMDZjNzVcIixcbiAgICBcIiNkMTlhNjZcIixcbiAgICBcIiNlNWMwN2JcIixcbiAgICBcIiM5OGMzNzlcIixcbiAgICBcIiM1NmI2YzJcIixcbiAgICBcIiM2MWFmZWZcIixcbiAgICBcIiNjNjc4ZGRcIixcbiAgICBcIiNiZTUwNDZcIixcbiAgXSxcbiAgXCJwYXBlcmNvbG9yLWRhcmtcIjogW1xuICAgIFwiIzFjMWMxY1wiLFxuICAgIFwiI2FmMDA1ZlwiLFxuICAgIFwiIzVmYWYwMFwiLFxuICAgIFwiI2Q3YWY1ZlwiLFxuICAgIFwiIzVmYWZkN1wiLFxuICAgIFwiIzgwODA4MFwiLFxuICAgIFwiI2Q3ODc1ZlwiLFxuICAgIFwiI2QwZDBkMFwiLFxuICAgIFwiIzU4NTg1OFwiLFxuICAgIFwiIzVmYWY1ZlwiLFxuICAgIFwiI2FmZDcwMFwiLFxuICAgIFwiI2FmODdkN1wiLFxuICAgIFwiI2ZmYWYwMFwiLFxuICAgIFwiI2ZmNWZhZlwiLFxuICAgIFwiIzAwYWZhZlwiLFxuICAgIFwiIzVmODc4N1wiLFxuICBdLFxuICBcInBhcGVyY29sb3ItbGlnaHRcIjogW1xuICAgIFwiI2VlZWVlZVwiLFxuICAgIFwiI2FmMDAwMFwiLFxuICAgIFwiIzAwODcwMFwiLFxuICAgIFwiIzVmODcwMFwiLFxuICAgIFwiIzAwODdhZlwiLFxuICAgIFwiIzg3ODc4N1wiLFxuICAgIFwiIzAwNWY4N1wiLFxuICAgIFwiIzQ0NDQ0NFwiLFxuICAgIFwiI2JjYmNiY1wiLFxuICAgIFwiI2Q3MDAwMFwiLFxuICAgIFwiI2Q3MDA4N1wiLFxuICAgIFwiIzg3MDBhZlwiLFxuICAgIFwiI2Q3NWYwMFwiLFxuICAgIFwiI2Q3NWYwMFwiLFxuICAgIFwiIzAwNWZhZlwiLFxuICAgIFwiIzAwNWY4N1wiLFxuICBdLFxuICBwYXJhaXNvOiBbXG4gICAgXCIjMmYxZTJlXCIsXG4gICAgXCIjNDEzMjNmXCIsXG4gICAgXCIjNGY0MjRjXCIsXG4gICAgXCIjNzc2ZTcxXCIsXG4gICAgXCIjOGQ4Njg3XCIsXG4gICAgXCIjYTM5ZTliXCIsXG4gICAgXCIjYjliNmIwXCIsXG4gICAgXCIjZTdlOWRiXCIsXG4gICAgXCIjZWY2MTU1XCIsXG4gICAgXCIjZjk5YjE1XCIsXG4gICAgXCIjZmVjNDE4XCIsXG4gICAgXCIjNDhiNjg1XCIsXG4gICAgXCIjNWJjNGJmXCIsXG4gICAgXCIjMDZiNmVmXCIsXG4gICAgXCIjODE1YmE0XCIsXG4gICAgXCIjZTk2YmE4XCIsXG4gIF0sXG4gIHBpY286IFtcbiAgICBcIiMwMDAwMDBcIixcbiAgICBcIiMxZDJiNTNcIixcbiAgICBcIiM3ZTI1NTNcIixcbiAgICBcIiMwMDg3NTFcIixcbiAgICBcIiNhYjUyMzZcIixcbiAgICBcIiM1ZjU3NGZcIixcbiAgICBcIiNjMmMzYzdcIixcbiAgICBcIiNmZmYxZThcIixcbiAgICBcIiNmZjAwNGRcIixcbiAgICBcIiNmZmEzMDBcIixcbiAgICBcIiNmZmYwMjRcIixcbiAgICBcIiMwMGU3NTZcIixcbiAgICBcIiMyOWFkZmZcIixcbiAgICBcIiM4Mzc2OWNcIixcbiAgICBcIiNmZjc3YThcIixcbiAgICBcIiNmZmNjYWFcIixcbiAgXSxcbiAgcG9wOiBbXG4gICAgXCIjMDAwMDAwXCIsXG4gICAgXCIjMjAyMDIwXCIsXG4gICAgXCIjMzAzMDMwXCIsXG4gICAgXCIjNTA1MDUwXCIsXG4gICAgXCIjYjBiMGIwXCIsXG4gICAgXCIjZDBkMGQwXCIsXG4gICAgXCIjZTBlMGUwXCIsXG4gICAgXCIjZmZmZmZmXCIsXG4gICAgXCIjZWIwMDhhXCIsXG4gICAgXCIjZjI5MzMzXCIsXG4gICAgXCIjZjhjYTEyXCIsXG4gICAgXCIjMzdiMzQ5XCIsXG4gICAgXCIjMDBhYWJiXCIsXG4gICAgXCIjMGU1YTk0XCIsXG4gICAgXCIjYjMxZThkXCIsXG4gICAgXCIjN2EyZDAwXCIsXG4gIF0sXG4gIHJhaWxzY2FzdHM6IFtcbiAgICBcIiMyYjJiMmJcIixcbiAgICBcIiMyNzI5MzVcIixcbiAgICBcIiMzYTQwNTVcIixcbiAgICBcIiM1YTY0N2VcIixcbiAgICBcIiNkNGNmYzlcIixcbiAgICBcIiNlNmUxZGNcIixcbiAgICBcIiNmNGYxZWRcIixcbiAgICBcIiNmOWY3ZjNcIixcbiAgICBcIiNkYTQ5MzlcIixcbiAgICBcIiNjYzc4MzNcIixcbiAgICBcIiNmZmM2NmRcIixcbiAgICBcIiNhNWMyNjFcIixcbiAgICBcIiM1MTlmNTBcIixcbiAgICBcIiM2ZDljYmVcIixcbiAgICBcIiNiNmIzZWJcIixcbiAgICBcIiNiYzk0NThcIixcbiAgXSxcbiAgc2V0aTogW1xuICAgIFwiIzE1MTcxOFwiLFxuICAgIFwiIzI4MmEyYlwiLFxuICAgIFwiIzNiNzU4Y1wiLFxuICAgIFwiIzQxNTM1YlwiLFxuICAgIFwiIzQzYTVkNVwiLFxuICAgIFwiI2Q2ZDZkNlwiLFxuICAgIFwiI2VlZWVlZVwiLFxuICAgIFwiI2ZmZmZmZlwiLFxuICAgIFwiI2NkM2Y0NVwiLFxuICAgIFwiI2RiN2I1NVwiLFxuICAgIFwiI2U2Y2Q2OVwiLFxuICAgIFwiIzlmY2E1NlwiLFxuICAgIFwiIzU1ZGJiZVwiLFxuICAgIFwiIzU1YjVkYlwiLFxuICAgIFwiI2EwNzRjNFwiLFxuICAgIFwiIzhhNTUzZlwiLFxuICBdLFxuICBcInNvbGFyaXplZC1kYXJrXCI6IFtcbiAgICBcIiMwMDJiMzZcIixcbiAgICBcIiMwNzM2NDJcIixcbiAgICBcIiM1ODZlNzVcIixcbiAgICBcIiM2NTdiODNcIixcbiAgICBcIiM4Mzk0OTZcIixcbiAgICBcIiM5M2ExYTFcIixcbiAgICBcIiNlZWU4ZDVcIixcbiAgICBcIiNmZGY2ZTNcIixcbiAgICBcIiNkYzMyMmZcIixcbiAgICBcIiNjYjRiMTZcIixcbiAgICBcIiNiNTg5MDBcIixcbiAgICBcIiM4NTk5MDBcIixcbiAgICBcIiMyYWExOThcIixcbiAgICBcIiMyNjhiZDJcIixcbiAgICBcIiM2YzcxYzRcIixcbiAgICBcIiNkMzM2ODJcIixcbiAgXSxcbiAgXCJzb2xhcml6ZWQtbGlnaHRcIjogW1xuICAgIFwiI2ZkZjZlM1wiLFxuICAgIFwiI2VlZThkNVwiLFxuICAgIFwiIzkzYTFhMVwiLFxuICAgIFwiIzgzOTQ5NlwiLFxuICAgIFwiIzY1N2I4M1wiLFxuICAgIFwiIzU4NmU3NVwiLFxuICAgIFwiIzA3MzY0MlwiLFxuICAgIFwiIzAwMmIzNlwiLFxuICAgIFwiI2RjMzIyZlwiLFxuICAgIFwiI2NiNGIxNlwiLFxuICAgIFwiI2I1ODkwMFwiLFxuICAgIFwiIzg1OTkwMFwiLFxuICAgIFwiIzJhYTE5OFwiLFxuICAgIFwiIzI2OGJkMlwiLFxuICAgIFwiIzZjNzFjNFwiLFxuICAgIFwiI2QzMzY4MlwiLFxuICBdLFxuICBzcGFjZW1hY3M6IFtcbiAgICBcIiMxZjIwMjJcIixcbiAgICBcIiMyODI4MjhcIixcbiAgICBcIiM0NDQxNTVcIixcbiAgICBcIiM1ODU4NThcIixcbiAgICBcIiNiOGI4YjhcIixcbiAgICBcIiNhM2EzYTNcIixcbiAgICBcIiNlOGU4ZThcIixcbiAgICBcIiNmOGY4ZjhcIixcbiAgICBcIiNmMjI0MWZcIixcbiAgICBcIiNmZmE1MDBcIixcbiAgICBcIiNiMTk1MWRcIixcbiAgICBcIiM2N2IxMWRcIixcbiAgICBcIiMyZDk1NzRcIixcbiAgICBcIiM0Zjk3ZDdcIixcbiAgICBcIiNhMzFkYjFcIixcbiAgICBcIiNiMDMwNjBcIixcbiAgXSxcbiAgXCJzdW1tZXJmcnVpdC1kYXJrXCI6IFtcbiAgICBcIiMxNTE1MTVcIixcbiAgICBcIiMyMDIwMjBcIixcbiAgICBcIiMzMDMwMzBcIixcbiAgICBcIiM1MDUwNTBcIixcbiAgICBcIiNiMGIwYjBcIixcbiAgICBcIiNkMGQwZDBcIixcbiAgICBcIiNlMGUwZTBcIixcbiAgICBcIiNmZmZmZmZcIixcbiAgICBcIiNmZjAwODZcIixcbiAgICBcIiNmZDg5MDBcIixcbiAgICBcIiNhYmE4MDBcIixcbiAgICBcIiMwMGM5MThcIixcbiAgICBcIiMxZmFhYWFcIixcbiAgICBcIiMzNzc3ZTZcIixcbiAgICBcIiNhZDAwYTFcIixcbiAgICBcIiNjYzY2MzNcIixcbiAgXSxcbiAgXCJzdW1tZXJmcnVpdC1saWdodFwiOiBbXG4gICAgXCIjZmZmZmZmXCIsXG4gICAgXCIjZTBlMGUwXCIsXG4gICAgXCIjZDBkMGQwXCIsXG4gICAgXCIjYjBiMGIwXCIsXG4gICAgXCIjMDAwMDAwXCIsXG4gICAgXCIjMTAxMDEwXCIsXG4gICAgXCIjMTUxNTE1XCIsXG4gICAgXCIjMjAyMDIwXCIsXG4gICAgXCIjZmYwMDg2XCIsXG4gICAgXCIjZmQ4OTAwXCIsXG4gICAgXCIjYWJhODAwXCIsXG4gICAgXCIjMDBjOTE4XCIsXG4gICAgXCIjMWZhYWFhXCIsXG4gICAgXCIjMzc3N2U2XCIsXG4gICAgXCIjYWQwMGExXCIsXG4gICAgXCIjY2M2NjMzXCIsXG4gIF0sXG4gIFwidG9tb3Jyb3ctbmlnaHRcIjogW1xuICAgIFwiIzFkMWYyMVwiLFxuICAgIFwiIzI4MmEyZVwiLFxuICAgIFwiIzM3M2I0MVwiLFxuICAgIFwiIzk2OTg5NlwiLFxuICAgIFwiI2I0YjdiNFwiLFxuICAgIFwiI2M1YzhjNlwiLFxuICAgIFwiI2UwZTBlMFwiLFxuICAgIFwiI2ZmZmZmZlwiLFxuICAgIFwiI2NjNjY2NlwiLFxuICAgIFwiI2RlOTM1ZlwiLFxuICAgIFwiI2YwYzY3NFwiLFxuICAgIFwiI2I1YmQ2OFwiLFxuICAgIFwiIzhhYmViN1wiLFxuICAgIFwiIzgxYTJiZVwiLFxuICAgIFwiI2IyOTRiYlwiLFxuICAgIFwiI2EzNjg1YVwiLFxuICBdLFxuICB0b21vcnJvdzogW1xuICAgIFwiI2ZmZmZmZlwiLFxuICAgIFwiI2UwZTBlMFwiLFxuICAgIFwiI2Q2ZDZkNlwiLFxuICAgIFwiIzhlOTA4Y1wiLFxuICAgIFwiIzk2OTg5NlwiLFxuICAgIFwiIzRkNGQ0Y1wiLFxuICAgIFwiIzI4MmEyZVwiLFxuICAgIFwiIzFkMWYyMVwiLFxuICAgIFwiI2M4MjgyOVwiLFxuICAgIFwiI2Y1ODcxZlwiLFxuICAgIFwiI2VhYjcwMFwiLFxuICAgIFwiIzcxOGMwMFwiLFxuICAgIFwiIzNlOTk5ZlwiLFxuICAgIFwiIzQyNzFhZVwiLFxuICAgIFwiIzg5NTlhOFwiLFxuICAgIFwiI2EzNjg1YVwiLFxuICBdLFxuICB0dWJlOiBbXG4gICAgXCIjMjMxZjIwXCIsXG4gICAgXCIjMWMzZjk1XCIsXG4gICAgXCIjNWE1NzU4XCIsXG4gICAgXCIjNzM3MTcxXCIsXG4gICAgXCIjOTU5Y2ExXCIsXG4gICAgXCIjZDlkOGQ4XCIsXG4gICAgXCIjZTdlN2U4XCIsXG4gICAgXCIjZmZmZmZmXCIsXG4gICAgXCIjZWUyZTI0XCIsXG4gICAgXCIjZjM4NmExXCIsXG4gICAgXCIjZmZkMjA0XCIsXG4gICAgXCIjMDA4NTNlXCIsXG4gICAgXCIjODVjZWJjXCIsXG4gICAgXCIjMDA5ZGRjXCIsXG4gICAgXCIjOTgwMDVkXCIsXG4gICAgXCIjYjA2MTEwXCIsXG4gIF0sXG4gIHR3aWxpZ2h0OiBbXG4gICAgXCIjMWUxZTFlXCIsXG4gICAgXCIjMzIzNTM3XCIsXG4gICAgXCIjNDY0YjUwXCIsXG4gICAgXCIjNWY1YTYwXCIsXG4gICAgXCIjODM4MTg0XCIsXG4gICAgXCIjYTdhN2E3XCIsXG4gICAgXCIjYzNjM2MzXCIsXG4gICAgXCIjZmZmZmZmXCIsXG4gICAgXCIjY2Y2YTRjXCIsXG4gICAgXCIjY2RhODY5XCIsXG4gICAgXCIjZjllZTk4XCIsXG4gICAgXCIjOGY5ZDZhXCIsXG4gICAgXCIjYWZjNGRiXCIsXG4gICAgXCIjNzU4N2E2XCIsXG4gICAgXCIjOWI4NTlkXCIsXG4gICAgXCIjOWI3MDNmXCIsXG4gIF0sXG4gIHdvb2RsYW5kOiBbXG4gICAgXCIjMjMxZTE4XCIsXG4gICAgXCIjMzAyYjI1XCIsXG4gICAgXCIjNDg0MTNhXCIsXG4gICAgXCIjOWQ4YjcwXCIsXG4gICAgXCIjYjRhNDkwXCIsXG4gICAgXCIjY2FiY2IxXCIsXG4gICAgXCIjZDdjOGJjXCIsXG4gICAgXCIjZTRkNGM4XCIsXG4gICAgXCIjZDM1YzVjXCIsXG4gICAgXCIjY2E3ZjMyXCIsXG4gICAgXCIjZTBhYzE2XCIsXG4gICAgXCIjYjdiYTUzXCIsXG4gICAgXCIjNmViOTU4XCIsXG4gICAgXCIjODhhNGQzXCIsXG4gICAgXCIjYmI5MGUyXCIsXG4gICAgXCIjYjQ5MzY4XCIsXG4gIF0sXG4gIHplbmJ1cm46IFtcbiAgICBcIiMzODM4MzhcIixcbiAgICBcIiM0MDQwNDBcIixcbiAgICBcIiM2MDYwNjBcIixcbiAgICBcIiM2ZjZmNmZcIixcbiAgICBcIiM4MDgwODBcIixcbiAgICBcIiNkY2RjY2NcIixcbiAgICBcIiNjMGMwYzBcIixcbiAgICBcIiNmZmZmZmZcIixcbiAgICBcIiNkY2EzYTNcIixcbiAgICBcIiNkZmFmOGZcIixcbiAgICBcIiNlMGNmOWZcIixcbiAgICBcIiM1ZjdmNWZcIixcbiAgICBcIiM5M2UwZTNcIixcbiAgICBcIiM3Y2I4YmJcIixcbiAgICBcIiNkYzhjYzNcIixcbiAgICBcIiMwMDAwMDBcIixcbiAgXSxcbn1cblxuZXhwb3J0IGNvbnN0IGF2YWlsYWJsZVRoZW1lcyA9IE9iamVjdC5rZXlzKHRoZW1lcylcblxuY29uc3QgQ1NTX1ZBUklBQkxFX1BBVFRFUk4gPSAvXnZhclxcKFxccyotLVtcXHctXStcXHMqXFwpJC9cblxuY29uc3QgaXNTYWZlVGhlbWVWYWx1ZSA9ICh2YWx1ZTogdW5rbm93bik6IHZhbHVlIGlzIHN0cmluZyA9PiB7XG4gIGlmICh0eXBlb2YgdmFsdWUgIT09IFwic3RyaW5nXCIgfHwgdmFsdWUudHJpbSgpID09PSBcIlwiKSByZXR1cm4gZmFsc2VcbiAgLy8gUHJldmVudCBicmVha2luZyBvdXQgb2YgdGhlIGdlbmVyYXRlZCBkZWNsYXJhdGlvbiBibG9jay5cbiAgaWYgKC9bO3t9PD5dLy50ZXN0KHZhbHVlKSkgcmV0dXJuIGZhbHNlXG4gIGlmIChDU1NfVkFSSUFCTEVfUEFUVEVSTi50ZXN0KHZhbHVlKSkgcmV0dXJuIHRydWVcbiAgaWYgKHR5cGVvZiBDU1MgIT09IFwidW5kZWZpbmVkXCIgJiYgdHlwZW9mIENTUy5zdXBwb3J0cyA9PT0gXCJmdW5jdGlvblwiKSB7XG4gICAgcmV0dXJuIENTUy5zdXBwb3J0cyhcImNvbG9yXCIsIHZhbHVlKVxuICB9XG4gIHJldHVybiB0cnVlXG59XG5cbmNvbnN0IHJlc29sdmVUaGVtZSA9IChuYW1lT3JPYmplY3Q6IHN0cmluZyB8IFJlY29yZDxzdHJpbmcsIHN0cmluZz4pOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0+IHtcbiAgaWYgKHR5cGVvZiBuYW1lT3JPYmplY3QgPT09IFwic3RyaW5nXCIpIHtcbiAgICBpZiAoIU9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHkuY2FsbCh0aGVtZXMsIG5hbWVPck9iamVjdCkpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcihgJHtuYW1lT3JPYmplY3R9IG5vdCBmb3VuZGApXG4gICAgfVxuICAgIHJldHVybiB0aGVtZXNbbmFtZU9yT2JqZWN0XS5yZWR1Y2U8UmVjb3JkPHN0cmluZywgc3RyaW5nPj4oKG1hcCwgdmFsdWUsIGluZGV4KSA9PiB7XG4gICAgICBtYXBbYGJhc2UwJHtpbmRleC50b1N0cmluZygxNikudG9VcHBlckNhc2UoKX1gXSA9IHZhbHVlXG4gICAgICByZXR1cm4gbWFwXG4gICAgfSwge30pXG4gIH1cbiAgcmV0dXJuIG5hbWVPck9iamVjdFxufVxuXG5jb25zdCBIRVhfQ09MT1IgPSAvXiMoWzAtOWEtZl17M318WzAtOWEtZl17Nn0pJC9pXG5cbmNvbnN0IHBhcnNlSGV4Q29sb3IgPSAodmFsdWU6IHN0cmluZyk6IFtudW1iZXIsIG51bWJlciwgbnVtYmVyXSB8IG51bGwgPT4ge1xuICBjb25zdCBtYXRjaCA9IEhFWF9DT0xPUi5leGVjKHZhbHVlLnRyaW0oKSlcbiAgaWYgKCFtYXRjaCkgcmV0dXJuIG51bGxcbiAgbGV0IGJvZHkgPSBtYXRjaFsxXVxuICBpZiAoYm9keS5sZW5ndGggPT09IDMpIHtcbiAgICBib2R5ID0gYm9keVxuICAgICAgLnNwbGl0KFwiXCIpXG4gICAgICAubWFwKChjaGFyYWN0ZXIpID0+IGNoYXJhY3RlciArIGNoYXJhY3RlcilcbiAgICAgIC5qb2luKFwiXCIpXG4gIH1cbiAgcmV0dXJuIFtcbiAgICBOdW1iZXIucGFyc2VJbnQoYm9keS5zbGljZSgwLCAyKSwgMTYpIC8gMjU1LFxuICAgIE51bWJlci5wYXJzZUludChib2R5LnNsaWNlKDIsIDQpLCAxNikgLyAyNTUsXG4gICAgTnVtYmVyLnBhcnNlSW50KGJvZHkuc2xpY2UoNCwgNiksIDE2KSAvIDI1NSxcbiAgXVxufVxuXG5jb25zdCByZWxhdGl2ZUx1bWluYW5jZSA9IChbcmVkLCBncmVlbiwgYmx1ZV06IFtudW1iZXIsIG51bWJlciwgbnVtYmVyXSk6IG51bWJlciA9PiB7XG4gIGNvbnN0IGxpbmVhciA9IChjaGFubmVsOiBudW1iZXIpOiBudW1iZXIgPT5cbiAgICBjaGFubmVsIDw9IDAuMDM5MjggPyBjaGFubmVsIC8gMTIuOTIgOiAoKGNoYW5uZWwgKyAwLjA1NSkgLyAxLjA1NSkgKiogMi40XG4gIHJldHVybiAwLjIxMjYgKiBsaW5lYXIocmVkKSArIDAuNzE1MiAqIGxpbmVhcihncmVlbikgKyAwLjA3MjIgKiBsaW5lYXIoYmx1ZSlcbn1cblxuY29uc3QgY29udHJhc3RSYXRpbyA9IChmaXJzdDogW251bWJlciwgbnVtYmVyLCBudW1iZXJdLCBzZWNvbmQ6IFtudW1iZXIsIG51bWJlciwgbnVtYmVyXSk6IG51bWJlciA9PiB7XG4gIGNvbnN0IGZpcnN0THVtaW5hbmNlID0gcmVsYXRpdmVMdW1pbmFuY2UoZmlyc3QpXG4gIGNvbnN0IHNlY29uZEx1bWluYW5jZSA9IHJlbGF0aXZlTHVtaW5hbmNlKHNlY29uZClcbiAgcmV0dXJuIChNYXRoLm1heChmaXJzdEx1bWluYW5jZSwgc2Vjb25kTHVtaW5hbmNlKSArIDAuMDUpIC8gKE1hdGgubWluKGZpcnN0THVtaW5hbmNlLCBzZWNvbmRMdW1pbmFuY2UpICsgMC4wNSlcbn1cblxuLyoqXG4gKiBQaWNrcyB0aGUgdGhlbWUgZm9yZWdyb3VuZCB3aXRoIHRoZSBiZXN0IGNvbnRyYXN0IGFnYWluc3QgdGhlIGRlZmF1bHRcbiAqIGJhY2tncm91bmQuIFRoaXMga2VlcHMgdG9vbGJhciBpY29ucywga2V5cyBhbmQgVUkgdGV4dCByZWFkYWJsZSBhY3Jvc3MgYWxsIHRoZW1lcyxcbiAqIGluY2x1ZGluZyBwYWxldHRlcyB3aGVyZSBgYmFzZTBEYCBpcyB0b28gY2xvc2UgdG8gYGJhc2UwMWAuXG4gKi9cbmV4cG9ydCBjb25zdCB0aGVtZUZvcmVncm91bmRDb2xvciA9IChuYW1lT3JPYmplY3Q6IHN0cmluZyB8IFJlY29yZDxzdHJpbmcsIHN0cmluZz4pOiBzdHJpbmcgPT4ge1xuICBsZXQgdGhlbWU6IFJlY29yZDxzdHJpbmcsIHN0cmluZz5cbiAgdHJ5IHtcbiAgICB0aGVtZSA9IHJlc29sdmVUaGVtZShuYW1lT3JPYmplY3QpXG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBcInZhcigtLWJhc2UwNylcIlxuICB9XG5cbiAgY29uc3QgYmFja2dyb3VuZCA9IHRoZW1lLmJhc2UwMCA/IHBhcnNlSGV4Q29sb3IodGhlbWUuYmFzZTAwKSA6IG51bGxcbiAgaWYgKCFiYWNrZ3JvdW5kKSByZXR1cm4gXCJ2YXIoLS1iYXNlMDcpXCJcblxuICBsZXQgYmVzdCA9IFwidmFyKC0tYmFzZTA3KVwiXG4gIGxldCBiZXN0Q29udHJhc3QgPSAtMVxuICBmb3IgKGNvbnN0IGtleSBvZiBbXCJiYXNlMDdcIiwgXCJiYXNlMDZcIiwgXCJiYXNlMDVcIl0pIHtcbiAgICBjb25zdCB2YWx1ZSA9IHRoZW1lW2tleV1cbiAgICBpZiAodHlwZW9mIHZhbHVlICE9PSBcInN0cmluZ1wiKSBjb250aW51ZVxuICAgIGNvbnN0IGNvbG9yID0gcGFyc2VIZXhDb2xvcih2YWx1ZSlcbiAgICBpZiAoIWNvbG9yKSBjb250aW51ZVxuICAgIGNvbnN0IGNvbnRyYXN0ID0gY29udHJhc3RSYXRpbyhjb2xvciwgYmFja2dyb3VuZClcbiAgICBpZiAoY29udHJhc3QgPiBiZXN0Q29udHJhc3QpIHtcbiAgICAgIGJlc3RDb250cmFzdCA9IGNvbnRyYXN0XG4gICAgICBiZXN0ID0gdmFsdWVcbiAgICB9XG4gIH1cbiAgcmV0dXJuIGJlc3Rcbn1cblxuZXhwb3J0IGNvbnN0IHRoZW1lU3R5bGVzID0gKG5hbWVPck9iamVjdDogc3RyaW5nIHwgUmVjb3JkPHN0cmluZywgc3RyaW5nPik6IHN0cmluZyA9PiB7XG4gIGNvbnN0IHRoZW1lID0gcmVzb2x2ZVRoZW1lKG5hbWVPck9iamVjdClcbiAgY29uc3QgZW50cmllcyA9IE9iamVjdC5lbnRyaWVzKHRoZW1lKVxuICBjb25zdCBub3JtYWxpemVkRW50cmllcyA9IGVudHJpZXMubWFwKChba2V5LCB2YWx1ZV0pID0+IHtcbiAgICBjb25zdCBtYXRjaCA9IC9eYmFzZTAoWzAtOWEtZl0pJC9pLmV4ZWMoa2V5KVxuICAgIGlmICghbWF0Y2gpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcihgSW52YWxpZCB0aGVtZSB2YWx1ZSBmb3IgJHtrZXl9YClcbiAgICB9XG4gICAgaWYgKCFpc1NhZmVUaGVtZVZhbHVlKHZhbHVlKSkge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKGBJbnZhbGlkIHRoZW1lIHZhbHVlIGZvciAke2tleX1gKVxuICAgIH1cbiAgICByZXR1cm4gW2BiYXNlMCR7bWF0Y2hbMV0udG9VcHBlckNhc2UoKX1gLCB2YWx1ZV1cbiAgfSlcblxuICByZXR1cm4gYDpob3N0eyR7bm9ybWFsaXplZEVudHJpZXMubWFwKChba2V5LCB2YWx1ZV0pID0+IGAtLSR7a2V5fTogJHt2YWx1ZX07YCkuam9pbihcIlwiKX19YFxufVxuIiwgImV4cG9ydCBmdW5jdGlvbiB2YWxpZGF0ZUJvb2xlYW4odmFsdWU6IHVua25vd24pOiBib29sZWFuIHtcbiAgaWYgKHR5cGVvZiB2YWx1ZSA9PT0gXCJib29sZWFuXCIpIHJldHVybiB2YWx1ZVxuICBpZiAodmFsdWUgPT09IFwidHJ1ZVwiKSByZXR1cm4gdHJ1ZVxuICBpZiAodmFsdWUgPT09IFwiZmFsc2VcIikgcmV0dXJuIGZhbHNlXG4gIHRocm93IG5ldyBFcnJvcihcInNob3VsZCBiZSBhIGJvb2xlYW5cIilcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHZhbGlkYXRlU3RyaW5nKHZhbHVlOiB1bmtub3duKTogc3RyaW5nIHtcbiAgaWYgKHR5cGVvZiB2YWx1ZSA9PT0gXCJzdHJpbmdcIikgcmV0dXJuIHZhbHVlXG4gIHRocm93IG5ldyBFcnJvcihcInNob3VsZCBiZSBhIHN0cmluZ1wiKVxufVxuXG5leHBvcnQgZnVuY3Rpb24gdmFsaWRhdGVQb3NpdGl2ZU51bWJlcih2YWx1ZTogdW5rbm93bik6IG51bWJlciB7XG4gIGlmICh0eXBlb2YgdmFsdWUgPT09IFwibnVtYmVyXCIgJiYgdmFsdWUgPj0gMCAmJiBOdW1iZXIuaXNGaW5pdGUodmFsdWUpKSByZXR1cm4gdmFsdWVcbiAgaWYgKHR5cGVvZiB2YWx1ZSA9PT0gXCJzdHJpbmdcIiAmJiB2YWx1ZS50cmltKCkgIT09IFwiXCIpIHtcbiAgICBjb25zdCBwYXJzZWQgPSBOdW1iZXIodmFsdWUpXG4gICAgaWYgKE51bWJlci5pc0Zpbml0ZShwYXJzZWQpICYmIHBhcnNlZCA+PSAwKSByZXR1cm4gcGFyc2VkXG4gIH1cbiAgdGhyb3cgbmV3IEVycm9yKFwic2hvdWxkIGJlIGEgcG9zaXRpdmUgbnVtYmVyXCIpXG59XG5cbmV4cG9ydCBmdW5jdGlvbiB2YWxpZGF0ZUJvb2xlYW5PclBvc2l0aXZlTnVtYmVyKHZhbHVlOiB1bmtub3duKTogYm9vbGVhbiB8IG51bWJlciB7XG4gIGlmICh0eXBlb2YgdmFsdWUgPT09IFwiYm9vbGVhblwiKSByZXR1cm4gdmFsdWVcbiAgaWYgKHR5cGVvZiB2YWx1ZSA9PT0gXCJudW1iZXJcIiAmJiB2YWx1ZSA+PSAwICYmIE51bWJlci5pc0Zpbml0ZSh2YWx1ZSkpIHJldHVybiB2YWx1ZVxuICBpZiAodmFsdWUgPT09IFwidHJ1ZVwiKSByZXR1cm4gdHJ1ZVxuICBpZiAodmFsdWUgPT09IFwiZmFsc2VcIikgcmV0dXJuIGZhbHNlXG4gIGlmICh0eXBlb2YgdmFsdWUgPT09IFwic3RyaW5nXCIgJiYgdmFsdWUudHJpbSgpICE9PSBcIlwiKSB7XG4gICAgY29uc3QgcGFyc2VkID0gTnVtYmVyKHZhbHVlKVxuICAgIGlmIChOdW1iZXIuaXNGaW5pdGUocGFyc2VkKSAmJiBwYXJzZWQgPj0gMCkgcmV0dXJuIHBhcnNlZFxuICB9XG4gIHRocm93IG5ldyBFcnJvcihcInNob3VsZCBiZSBhIGJvb2xlYW4gb3IgYSBwb3NpdGl2ZSBudW1iZXJcIilcbn1cbiIsICJpbXBvcnQgc3R5bGVzIGZyb20gXCIuL3N0eWxlcy5jc3M/aW5saW5lXCJcbmltcG9ydCB7IEhpc3RvcnkgfSBmcm9tIFwiLi9oaXN0b3J5LmpzXCJcbmltcG9ydCB7IGNoaWxkUG9pbnRlciwgbGFzdFNlZ21lbnQsIHBhcmVudFBvaW50ZXIgfSBmcm9tIFwiLi9qc29uLXBvaW50ZXIuanNcIlxuaW1wb3J0IHsgSnNvbkRvY3VtZW50LCB1bmlxdWVLZXksIHR5cGUgT3BlcmF0aW9uIH0gZnJvbSBcIi4vbW9kZWwuanNcIlxuaW1wb3J0IHsgUmVuZGVyZXIsIHR5cGUgUmVuZGVyZXJDYWxsYmFja3MgfSBmcm9tIFwiLi9yZW5kZXJlci9yZW5kZXJlci5qc1wiXG5pbXBvcnQgeyB0aGVtZUZvcmVncm91bmRDb2xvciwgdGhlbWVTdHlsZXMgfSBmcm9tIFwiLi90aGVtZXMuanNcIlxuaW1wb3J0IHR5cGUge1xuICBDaGFuZ2VPcGVyYXRpb24sXG4gIEV4cGFuZEljb25UeXBlLFxuICBKc29uQ2hhbmdlRGV0YWlsLFxuICBKc29uRGlydHlEZXRhaWwsXG4gIEpzb25FZGl0b3JPcHRpb25zLFxuICBKc29uSW5wdXREZXRhaWwsXG4gIEpzb25TZWxlY3Rpb25EZXRhaWwsXG4gIEpzb25UeXBlLFxuICBKc29uVmFsdWUsXG4gIFRoZW1lRGVmaW5pdGlvbixcbn0gZnJvbSBcIi4vdHlwZXMuanNcIlxuaW1wb3J0IHsgYXNzZXJ0SnNvblZhbHVlLCBjbG9uZUpzb25WYWx1ZSwgaXNDb250YWluZXIsIGlzSnNvbk9iamVjdCwganNvblR5cGVPZiwgcGFyc2VKc29uTnVtYmVyIH0gZnJvbSBcIi4vdmFsdWUuanNcIlxuaW1wb3J0IHtcbiAgdmFsaWRhdGVCb29sZWFuLFxuICB2YWxpZGF0ZUJvb2xlYW5PclBvc2l0aXZlTnVtYmVyLFxuICB2YWxpZGF0ZVBvc2l0aXZlTnVtYmVyLFxuICB2YWxpZGF0ZVN0cmluZyxcbn0gZnJvbSBcIi4vdmFsaWRhdG9yLmpzXCJcblxuY29uc3QgREVGQVVMVF9PUFRJT05TOiBKc29uRWRpdG9yT3B0aW9ucyA9IHtcbiAgaW5kZW50OiAyLFxuICBleHBhbmRlZDogMSxcbiAgdGhlbWU6IFwiZGVmYXVsdC1saWdodFwiLFxuICBzaG93RGF0YVR5cGVzOiB0cnVlLFxuICBzaG93VG9vbGJhcjogZmFsc2UsXG4gIGV4cGFuZEljb25UeXBlOiBcImFycm93XCIsXG4gIHNob3dDb3B5OiB0cnVlLFxuICBzaG93U2l6ZTogdHJ1ZSxcbiAgc2hvd0xpbms6IHRydWUsXG4gIHNob3dMaW5lQnJlYWtzOiBmYWxzZSxcbiAgc2hvd0luZGVudEd1aWRlczogdHJ1ZSxcbiAgcHJlc2VydmVFeHBhbmRlZDogZmFsc2UsXG4gIGV4cGFuZEVtcHR5OiB0cnVlLFxuICBjb3B5V2l0aEtleTogZmFsc2UsXG4gIHJlYWRvbmx5OiBmYWxzZSxcbiAgZW5hYmxlVW5kbzogdHJ1ZSxcbiAgbWF4VW5kb1N0ZXBzOiAyMDAsXG4gIGFycmF5Q2h1bmtTaXplOiAxMDAsXG59XG5cbnR5cGUgQm9vbGVhbk9wdGlvbk5hbWUgPVxuICB8IFwic2hvd0RhdGFUeXBlc1wiXG4gIHwgXCJzaG93VG9vbGJhclwiXG4gIHwgXCJzaG93Q29weVwiXG4gIHwgXCJzaG93U2l6ZVwiXG4gIHwgXCJzaG93TGlua1wiXG4gIHwgXCJzaG93TGluZUJyZWFrc1wiXG4gIHwgXCJzaG93SW5kZW50R3VpZGVzXCJcbiAgfCBcInByZXNlcnZlRXhwYW5kZWRcIlxuICB8IFwiZXhwYW5kRW1wdHlcIlxuICB8IFwiY29weVdpdGhLZXlcIlxuICB8IFwicmVhZG9ubHlcIlxuICB8IFwiZW5hYmxlVW5kb1wiXG5cbmNvbnN0IEJBU0VfU1RZTEVTID0gdHlwZW9mIHN0eWxlcyA9PT0gXCJzdHJpbmdcIiA/IHN0eWxlcyA6IFwiXCJcblxuY29uc3Qgc3VwcG9ydHNDb25zdHJ1Y3RhYmxlU3R5bGVzaGVldHMgPVxuICB0eXBlb2YgQ1NTU3R5bGVTaGVldCAhPT0gXCJ1bmRlZmluZWRcIiAmJlxuICB0eXBlb2YgQ1NTU3R5bGVTaGVldC5wcm90b3R5cGUucmVwbGFjZVN5bmMgPT09IFwiZnVuY3Rpb25cIiAmJlxuICB0eXBlb2YgU2hhZG93Um9vdCAhPT0gXCJ1bmRlZmluZWRcIiAmJlxuICBcImFkb3B0ZWRTdHlsZVNoZWV0c1wiIGluIFNoYWRvd1Jvb3QucHJvdG90eXBlXG5cbmNvbnN0IGJhc2VTdHlsZVNoZWV0ID0gc3VwcG9ydHNDb25zdHJ1Y3RhYmxlU3R5bGVzaGVldHMgPyBuZXcgQ1NTU3R5bGVTaGVldCgpIDogbnVsbFxuaWYgKGJhc2VTdHlsZVNoZWV0KSBiYXNlU3R5bGVTaGVldC5yZXBsYWNlU3luYyhCQVNFX1NUWUxFUylcblxuLy8gS2VlcCB0aGUgbW9kdWxlIGltcG9ydGFibGUgaW4gU1NSIGVudmlyb25tZW50cyB3aGVyZSBIVE1MRWxlbWVudCBpcyBhYnNlbnQuXG5jb25zdCBIVE1MRWxlbWVudEJhc2U6IHR5cGVvZiBIVE1MRWxlbWVudCA9XG4gIHR5cGVvZiBIVE1MRWxlbWVudCA9PT0gXCJ1bmRlZmluZWRcIiA/IChjbGFzcyB7fSBhcyB1bmtub3duIGFzIHR5cGVvZiBIVE1MRWxlbWVudCkgOiBIVE1MRWxlbWVudFxuXG5jb25zdCBPQlNFUlZFRF9BVFRSSUJVVEVTID0gW1xuICBcImluZGVudFwiLFxuICBcImV4cGFuZGVkXCIsXG4gIFwidGhlbWVcIixcbiAgXCJzaG93LWRhdGEtdHlwZXNcIixcbiAgXCJzaG93LXRvb2xiYXJcIixcbiAgXCJleHBhbmQtaWNvbi10eXBlXCIsXG4gIFwic2hvdy1jb3B5XCIsXG4gIFwic2hvdy1zaXplXCIsXG4gIFwic2hvdy1saW5rXCIsXG4gIFwic2hvdy1saW5lLWJyZWFrc1wiLFxuICBcInNob3ctaW5kZW50LWd1aWRlc1wiLFxuICBcInByZXNlcnZlLWV4cGFuZGVkXCIsXG4gIFwiZXhwYW5kLWVtcHR5XCIsXG4gIFwiY29weS13aXRoLWtleVwiLFxuICBcInJlYWRvbmx5XCIsXG4gIFwiZW5hYmxlLXVuZG9cIixcbiAgXCJtYXgtdW5kby1zdGVwc1wiLFxuICBcImFycmF5LWNodW5rLXNpemVcIixcbiAgXCJkYXRhXCIsXG5dIGFzIGNvbnN0XG5cbi8qKlxuICogYDxhbmR5cGYtanNvbi1lZGl0b3I+YCBcdTIwMTQgYSB0cmVlLWJhc2VkIEpTT04gZWRpdG9yIGJ1aWx0IGFzIGEgV2ViIENvbXBvbmVudC5cbiAqXG4gKiBUaGUgZWxlbWVudCBpcyBmcmFtZXdvcmsgYWdub3N0aWMuIEF0dHJpYnV0ZXMgYW5kIHByb3BlcnRpZXMgYXJlIGJvdGhcbiAqIHN1cHBvcnRlZDsgY29tcGxleCB2YWx1ZXMgKGBkYXRhYCwgYHRoZW1lYCkgc2hvdWxkIGJlIHNldCBhcyBwcm9wZXJ0aWVzLlxuICovXG5leHBvcnQgY2xhc3MgSnNvbkVkaXRvciBleHRlbmRzIEhUTUxFbGVtZW50QmFzZSB7XG4gIHN0YXRpYyBnZXQgb2JzZXJ2ZWRBdHRyaWJ1dGVzKCk6IHJlYWRvbmx5IHN0cmluZ1tdIHtcbiAgICByZXR1cm4gT0JTRVJWRURfQVRUUklCVVRFU1xuICB9XG5cbiAgI29wdGlvbnM6IEpzb25FZGl0b3JPcHRpb25zID0geyAuLi5ERUZBVUxUX09QVElPTlMgfVxuICAjZG9jdW1lbnQgPSBuZXcgSnNvbkRvY3VtZW50KG51bGwpXG4gICNoaXN0b3J5ID0gbmV3IEhpc3RvcnkoREVGQVVMVF9PUFRJT05TLm1heFVuZG9TdGVwcylcbiAgI3JlbmRlcmVyOiBSZW5kZXJlclxuICAjaW5pdGlhbERhdGE6IEpzb25WYWx1ZSB8IHVuZGVmaW5lZCA9IHVuZGVmaW5lZFxuICAjY2xlYW5TdGF0ZSA9IDBcbiAgI2RpcnR5ID0gZmFsc2VcbiAgI3RoZW1lU2hlZXQ6IENTU1N0eWxlU2hlZXQgfCBudWxsID0gbnVsbFxuICAjdGhlbWVTdHlsZUVsZW1lbnQ6IEhUTUxTdHlsZUVsZW1lbnQgfCBudWxsID0gbnVsbFxuICAjdGhlbWVBcHBsaWVkID0gZmFsc2VcbiAgI2hhc0RhdGEgPSBmYWxzZVxuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKClcblxuICAgIGNvbnN0IHNoYWRvd1Jvb3QgPSB0aGlzLmF0dGFjaFNoYWRvdyh7IG1vZGU6IFwib3BlblwiIH0pXG5cbiAgICBpZiAoc3VwcG9ydHNDb25zdHJ1Y3RhYmxlU3R5bGVzaGVldHMgJiYgYmFzZVN0eWxlU2hlZXQpIHtcbiAgICAgIHRoaXMuI3RoZW1lU2hlZXQgPSBuZXcgQ1NTU3R5bGVTaGVldCgpXG4gICAgICBzaGFkb3dSb290LmFkb3B0ZWRTdHlsZVNoZWV0cyA9IFtiYXNlU3R5bGVTaGVldCwgdGhpcy4jdGhlbWVTaGVldF1cbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgYmFzZVN0eWxlcyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJzdHlsZVwiKVxuICAgICAgYmFzZVN0eWxlcy50ZXh0Q29udGVudCA9IEJBU0VfU1RZTEVTXG4gICAgICBzaGFkb3dSb290LmFwcGVuZENoaWxkKGJhc2VTdHlsZXMpXG4gICAgICB0aGlzLiN0aGVtZVN0eWxlRWxlbWVudCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJzdHlsZVwiKVxuICAgICAgc2hhZG93Um9vdC5hcHBlbmRDaGlsZCh0aGlzLiN0aGVtZVN0eWxlRWxlbWVudClcbiAgICB9XG5cbiAgICB0aGlzLiNhcHBseVRoZW1lKERFRkFVTFRfT1BUSU9OUy50aGVtZSlcblxuICAgIGNvbnN0IGNhbGxiYWNrczogUmVuZGVyZXJDYWxsYmFja3MgPSB7XG4gICAgICBvblNlbGVjdDogKHBvaW50ZXIpID0+IHRoaXMuI2VtaXRTZWxlY3Rpb24ocG9pbnRlciksXG4gICAgICBvblRvZ2dsZTogKCkgPT4gdW5kZWZpbmVkLFxuICAgICAgb25Db21taXRWYWx1ZTogKHBvaW50ZXIsIHZhbHVlKSA9PiB0aGlzLiNjb21taXRWYWx1ZShwb2ludGVyLCB2YWx1ZSksXG4gICAgICBvbkNvbW1pdEtleTogKHBvaW50ZXIsIG5leHRLZXkpID0+IHRoaXMuI2NvbW1pdEtleShwb2ludGVyLCBuZXh0S2V5KSxcbiAgICAgIG9uSW5wdXQ6IChwb2ludGVyLCByYXcsIHZhbHVlLCB2YWxpZCkgPT4gdGhpcy4jZW1pdElucHV0KHBvaW50ZXIsIHJhdywgdmFsdWUsIHZhbGlkKSxcbiAgICAgIG9uQWRkQ2hpbGQ6IChwb2ludGVyKSA9PiB0aGlzLiNhZGRDaGlsZChwb2ludGVyKSxcbiAgICAgIG9uRGVsZXRlOiAocG9pbnRlcikgPT4gdGhpcy4jZGVsZXRlUG9pbnRlcihwb2ludGVyKSxcbiAgICAgIG9uRHVwbGljYXRlOiAocG9pbnRlcikgPT4gdGhpcy4jZHVwbGljYXRlKHBvaW50ZXIpLFxuICAgICAgb25DaGFuZ2VUeXBlOiAocG9pbnRlciwgdHlwZSkgPT4gdGhpcy4jY2hhbmdlVHlwZShwb2ludGVyLCB0eXBlKSxcbiAgICAgIG9uVW5kbzogKCkgPT4gdGhpcy51bmRvKCksXG4gICAgICBvblJlZG86ICgpID0+IHRoaXMucmVkbygpLFxuICAgICAgb25SZXNldDogKCkgPT4gdGhpcy4jcmVzZXQoKSxcbiAgICAgIG9uSW5kZW50Q2hhbmdlOiAoaW5kZW50KSA9PiB7XG4gICAgICAgIHRoaXMuaW5kZW50ID0gaW5kZW50XG4gICAgICB9LFxuICAgICAgb25FeHBhbmRlZENoYW5nZTogKGV4cGFuZGVkKSA9PiB7XG4gICAgICAgIHRoaXMuZXhwYW5kZWQgPSBleHBhbmRlZFxuICAgICAgfSxcbiAgICAgIG9uU2hvd0RldGFpbHNDaGFuZ2U6IChzaG93KSA9PiB7XG4gICAgICAgIHRoaXMuc2hvd0RhdGFUeXBlcyA9IHNob3dcbiAgICAgICAgdGhpcy5zaG93U2l6ZSA9IHNob3dcbiAgICAgIH0sXG4gICAgfVxuXG4gICAgdGhpcy4jcmVuZGVyZXIgPSBuZXcgUmVuZGVyZXIoc2hhZG93Um9vdCwgdGhpcy4jb3B0aW9ucywgY2FsbGJhY2tzKVxuICAgIHRoaXMuI3JlbmRlcmVyLnNldEhpc3RvcnlTdGF0ZShmYWxzZSwgZmFsc2UpXG4gICAgdGhpcy4jcmVuZGVyZXIuc2V0RGF0YSh1bmRlZmluZWQsIGZhbHNlKVxuICB9XG5cbiAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gIC8vIEF0dHJpYnV0ZXNcbiAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbiAgYXR0cmlidXRlQ2hhbmdlZENhbGxiYWNrKG5hbWU6IHN0cmluZywgX29sZFZhbHVlOiBzdHJpbmcgfCBudWxsLCBuZXdWYWx1ZTogc3RyaW5nIHwgbnVsbCk6IHZvaWQge1xuICAgIGlmIChuYW1lID09PSBcImRhdGFcIikge1xuICAgICAgdGhpcy5kYXRhID0gbmV3VmFsdWVcbiAgICAgIHJldHVyblxuICAgIH1cblxuICAgIGlmIChuZXdWYWx1ZSA9PT0gbnVsbCkge1xuICAgICAgdGhpcy4jYXBwbHlEZWZhdWx0KG5hbWUpXG4gICAgICByZXR1cm5cbiAgICB9XG5cbiAgICBjb25zdCB2YWx1ZSA9IG5ld1ZhbHVlID09PSBcIlwiIHx8IG5ld1ZhbHVlID09PSBuYW1lID8gXCJ0cnVlXCIgOiBuZXdWYWx1ZVxuXG4gICAgc3dpdGNoIChuYW1lKSB7XG4gICAgICBjYXNlIFwiaW5kZW50XCI6XG4gICAgICAgIHRoaXMuaW5kZW50ID0gdmFsdWVcbiAgICAgICAgcmV0dXJuXG4gICAgICBjYXNlIFwiZXhwYW5kZWRcIjpcbiAgICAgICAgdGhpcy5leHBhbmRlZCA9IHZhbHVlXG4gICAgICAgIHJldHVyblxuICAgICAgY2FzZSBcInRoZW1lXCI6XG4gICAgICAgIHRoaXMudGhlbWUgPSB2YWx1ZVxuICAgICAgICByZXR1cm5cbiAgICAgIGNhc2UgXCJzaG93LWRhdGEtdHlwZXNcIjpcbiAgICAgICAgdGhpcy5zaG93RGF0YVR5cGVzID0gdmFsdWVcbiAgICAgICAgcmV0dXJuXG4gICAgICBjYXNlIFwic2hvdy10b29sYmFyXCI6XG4gICAgICAgIHRoaXMuc2hvd1Rvb2xiYXIgPSB2YWx1ZVxuICAgICAgICByZXR1cm5cbiAgICAgIGNhc2UgXCJleHBhbmQtaWNvbi10eXBlXCI6XG4gICAgICAgIHRoaXMuZXhwYW5kSWNvblR5cGUgPSB2YWx1ZVxuICAgICAgICByZXR1cm5cbiAgICAgIGNhc2UgXCJzaG93LWNvcHlcIjpcbiAgICAgICAgdGhpcy5zaG93Q29weSA9IHZhbHVlXG4gICAgICAgIHJldHVyblxuICAgICAgY2FzZSBcInNob3ctc2l6ZVwiOlxuICAgICAgICB0aGlzLnNob3dTaXplID0gdmFsdWVcbiAgICAgICAgcmV0dXJuXG4gICAgICBjYXNlIFwic2hvdy1saW5rXCI6XG4gICAgICAgIHRoaXMuc2hvd0xpbmsgPSB2YWx1ZVxuICAgICAgICByZXR1cm5cbiAgICAgIGNhc2UgXCJzaG93LWxpbmUtYnJlYWtzXCI6XG4gICAgICAgIHRoaXMuc2hvd0xpbmVCcmVha3MgPSB2YWx1ZVxuICAgICAgICByZXR1cm5cbiAgICAgIGNhc2UgXCJzaG93LWluZGVudC1ndWlkZXNcIjpcbiAgICAgICAgdGhpcy5zaG93SW5kZW50R3VpZGVzID0gdmFsdWVcbiAgICAgICAgcmV0dXJuXG4gICAgICBjYXNlIFwicHJlc2VydmUtZXhwYW5kZWRcIjpcbiAgICAgICAgdGhpcy5wcmVzZXJ2ZUV4cGFuZGVkID0gdmFsdWVcbiAgICAgICAgcmV0dXJuXG4gICAgICBjYXNlIFwiZXhwYW5kLWVtcHR5XCI6XG4gICAgICAgIHRoaXMuZXhwYW5kRW1wdHkgPSB2YWx1ZVxuICAgICAgICByZXR1cm5cbiAgICAgIGNhc2UgXCJjb3B5LXdpdGgta2V5XCI6XG4gICAgICAgIHRoaXMuY29weVdpdGhLZXkgPSB2YWx1ZVxuICAgICAgICByZXR1cm5cbiAgICAgIGNhc2UgXCJyZWFkb25seVwiOlxuICAgICAgICB0aGlzLnJlYWRvbmx5ID0gdmFsdWVcbiAgICAgICAgcmV0dXJuXG4gICAgICBjYXNlIFwiZW5hYmxlLXVuZG9cIjpcbiAgICAgICAgdGhpcy5lbmFibGVVbmRvID0gdmFsdWVcbiAgICAgICAgcmV0dXJuXG4gICAgICBjYXNlIFwibWF4LXVuZG8tc3RlcHNcIjpcbiAgICAgICAgdGhpcy5tYXhVbmRvU3RlcHMgPSB2YWx1ZVxuICAgICAgICByZXR1cm5cbiAgICAgIGNhc2UgXCJhcnJheS1jaHVuay1zaXplXCI6XG4gICAgICAgIHRoaXMuYXJyYXlDaHVua1NpemUgPSB2YWx1ZVxuICAgICAgICByZXR1cm5cbiAgICAgIGRlZmF1bHQ6XG4gICAgICAgIHJldHVyblxuICAgIH1cbiAgfVxuXG4gIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICAvLyBQcm9wZXJ0aWVzXG4gIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG4gIGdldCBvcHRpb25zKCk6IEpzb25FZGl0b3JPcHRpb25zIHtcbiAgICByZXR1cm4geyAuLi50aGlzLiNvcHRpb25zIH1cbiAgfVxuXG4gIGdldCBkYXRhKCk6IEpzb25WYWx1ZSB7XG4gICAgcmV0dXJuIHRoaXMuI2RvY3VtZW50LnJvb3RcbiAgfVxuXG4gIHNldCBkYXRhKHZhbHVlOiB1bmtub3duKSB7XG4gICAgdGhpcy4jbG9hZCh2YWx1ZSwgdHJ1ZSlcbiAgfVxuXG4gIHNldCBpbmRlbnQodmFsdWU6IHVua25vd24pIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgaW5kZW50ID0gdmFsaWRhdGVQb3NpdGl2ZU51bWJlcih2YWx1ZSlcbiAgICAgIGlmICh0aGlzLiNvcHRpb25zLmluZGVudCA9PT0gaW5kZW50KSByZXR1cm5cbiAgICAgIHRoaXMuI29wdGlvbnMuaW5kZW50ID0gaW5kZW50XG4gICAgICB0aGlzLiNyZW5kZXJlci5zZXRPcHRpb25zKHRoaXMuI29wdGlvbnMpXG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIHRoaXMuI3dhcm4oYGluZGVudDogJHsoZXJyb3IgYXMgRXJyb3IpLm1lc3NhZ2V9YClcbiAgICB9XG4gIH1cblxuICBnZXQgaW5kZW50KCk6IG51bWJlciB7XG4gICAgcmV0dXJuIHRoaXMuI29wdGlvbnMuaW5kZW50XG4gIH1cblxuICBzZXQgZXhwYW5kZWQodmFsdWU6IHVua25vd24pIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZXhwYW5kZWQgPSB2YWxpZGF0ZUJvb2xlYW5PclBvc2l0aXZlTnVtYmVyKHZhbHVlKVxuICAgICAgaWYgKHRoaXMuI29wdGlvbnMuZXhwYW5kZWQgPT09IGV4cGFuZGVkKSByZXR1cm5cbiAgICAgIHRoaXMuI29wdGlvbnMuZXhwYW5kZWQgPSBleHBhbmRlZFxuICAgICAgdGhpcy4jcmVuZGVyZXIuc2V0T3B0aW9ucyh0aGlzLiNvcHRpb25zKVxuICAgICAgdGhpcy4jcmVuZGVyZXIucmVzZXRFeHBhbnNpb24oKVxuICAgICAgdGhpcy4jcmVuZGVyZXIucmVuZGVyKClcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgdGhpcy4jd2FybihgZXhwYW5kZWQ6ICR7KGVycm9yIGFzIEVycm9yKS5tZXNzYWdlfWApXG4gICAgfVxuICB9XG5cbiAgZ2V0IGV4cGFuZGVkKCk6IGJvb2xlYW4gfCBudW1iZXIge1xuICAgIHJldHVybiB0aGlzLiNvcHRpb25zLmV4cGFuZGVkXG4gIH1cblxuICBzZXQgdGhlbWUodmFsdWU6IHN0cmluZyB8IFRoZW1lRGVmaW5pdGlvbikge1xuICAgIHRoaXMuI2FwcGx5VGhlbWUodmFsdWUpXG4gIH1cblxuICBnZXQgdGhlbWUoKTogc3RyaW5nIHwgVGhlbWVEZWZpbml0aW9uIHtcbiAgICByZXR1cm4gdGhpcy4jb3B0aW9ucy50aGVtZVxuICB9XG5cbiAgc2V0IGV4cGFuZEljb25UeXBlKHZhbHVlOiB1bmtub3duKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGljb25UeXBlID0gdmFsaWRhdGVTdHJpbmcodmFsdWUpIGFzIEV4cGFuZEljb25UeXBlXG4gICAgICBpZiAoIVtcImFycm93XCIsIFwic3F1YXJlXCIsIFwiY2lyY2xlXCJdLmluY2x1ZGVzKGljb25UeXBlKSkge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoXCJzaG91bGQgYmUgb25lIG9mIGFycm93LCBzcXVhcmUsIGNpcmNsZVwiKVxuICAgICAgfVxuICAgICAgaWYgKHRoaXMuI29wdGlvbnMuZXhwYW5kSWNvblR5cGUgPT09IGljb25UeXBlKSByZXR1cm5cbiAgICAgIHRoaXMuI29wdGlvbnMuZXhwYW5kSWNvblR5cGUgPSBpY29uVHlwZVxuICAgICAgdGhpcy4jcmVuZGVyZXIuc2V0T3B0aW9ucyh0aGlzLiNvcHRpb25zKVxuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICB0aGlzLiN3YXJuKGBleHBhbmRJY29uVHlwZTogJHsoZXJyb3IgYXMgRXJyb3IpLm1lc3NhZ2V9YClcbiAgICB9XG4gIH1cblxuICBnZXQgZXhwYW5kSWNvblR5cGUoKTogRXhwYW5kSWNvblR5cGUge1xuICAgIHJldHVybiB0aGlzLiNvcHRpb25zLmV4cGFuZEljb25UeXBlXG4gIH1cblxuICBzZXQgbWF4VW5kb1N0ZXBzKHZhbHVlOiB1bmtub3duKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gdmFsaWRhdGVQb3NpdGl2ZU51bWJlcih2YWx1ZSlcbiAgICAgIGlmICh0aGlzLiNvcHRpb25zLm1heFVuZG9TdGVwcyA9PT0gc3RlcHMpIHJldHVyblxuICAgICAgdGhpcy4jb3B0aW9ucy5tYXhVbmRvU3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLmZsb29yKHN0ZXBzKSlcbiAgICAgIHRoaXMuI2hpc3Rvcnkuc2V0TGltaXQodGhpcy4jb3B0aW9ucy5tYXhVbmRvU3RlcHMpXG4gICAgICB0aGlzLiNzeW5jSGlzdG9yeVN0YXRlKClcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgdGhpcy4jd2FybihgbWF4VW5kb1N0ZXBzOiAkeyhlcnJvciBhcyBFcnJvcikubWVzc2FnZX1gKVxuICAgIH1cbiAgfVxuXG4gIGdldCBtYXhVbmRvU3RlcHMoKTogbnVtYmVyIHtcbiAgICByZXR1cm4gdGhpcy4jb3B0aW9ucy5tYXhVbmRvU3RlcHNcbiAgfVxuXG4gIHNldCBhcnJheUNodW5rU2l6ZSh2YWx1ZTogdW5rbm93bikge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBzaXplID0gdmFsaWRhdGVQb3NpdGl2ZU51bWJlcih2YWx1ZSlcbiAgICAgIGlmICh0aGlzLiNvcHRpb25zLmFycmF5Q2h1bmtTaXplID09PSBzaXplKSByZXR1cm5cbiAgICAgIHRoaXMuI29wdGlvbnMuYXJyYXlDaHVua1NpemUgPSBNYXRoLm1heCgxLCBNYXRoLmZsb29yKHNpemUpKVxuICAgICAgdGhpcy4jcmVuZGVyZXIuc2V0T3B0aW9ucyh0aGlzLiNvcHRpb25zKVxuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICB0aGlzLiN3YXJuKGBhcnJheUNodW5rU2l6ZTogJHsoZXJyb3IgYXMgRXJyb3IpLm1lc3NhZ2V9YClcbiAgICB9XG4gIH1cblxuICBnZXQgYXJyYXlDaHVua1NpemUoKTogbnVtYmVyIHtcbiAgICByZXR1cm4gdGhpcy4jb3B0aW9ucy5hcnJheUNodW5rU2l6ZVxuICB9XG5cbiAgc2V0IHNob3dEYXRhVHlwZXModmFsdWU6IHVua25vd24pIHtcbiAgICB0aGlzLiNzZXRCb29sZWFuT3B0aW9uKFwic2hvd0RhdGFUeXBlc1wiLCB2YWx1ZSlcbiAgfVxuXG4gIGdldCBzaG93RGF0YVR5cGVzKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLiNvcHRpb25zLnNob3dEYXRhVHlwZXNcbiAgfVxuXG4gIHNldCBzaG93VG9vbGJhcih2YWx1ZTogdW5rbm93bikge1xuICAgIHRoaXMuI3NldEJvb2xlYW5PcHRpb24oXCJzaG93VG9vbGJhclwiLCB2YWx1ZSlcbiAgfVxuXG4gIGdldCBzaG93VG9vbGJhcigpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy4jb3B0aW9ucy5zaG93VG9vbGJhclxuICB9XG5cbiAgc2V0IHNob3dDb3B5KHZhbHVlOiB1bmtub3duKSB7XG4gICAgdGhpcy4jc2V0Qm9vbGVhbk9wdGlvbihcInNob3dDb3B5XCIsIHZhbHVlKVxuICB9XG5cbiAgZ2V0IHNob3dDb3B5KCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLiNvcHRpb25zLnNob3dDb3B5XG4gIH1cblxuICBzZXQgc2hvd1NpemUodmFsdWU6IHVua25vd24pIHtcbiAgICB0aGlzLiNzZXRCb29sZWFuT3B0aW9uKFwic2hvd1NpemVcIiwgdmFsdWUpXG4gIH1cblxuICBnZXQgc2hvd1NpemUoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuI29wdGlvbnMuc2hvd1NpemVcbiAgfVxuXG4gIHNldCBzaG93TGluayh2YWx1ZTogdW5rbm93bikge1xuICAgIHRoaXMuI3NldEJvb2xlYW5PcHRpb24oXCJzaG93TGlua1wiLCB2YWx1ZSlcbiAgfVxuXG4gIGdldCBzaG93TGluaygpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy4jb3B0aW9ucy5zaG93TGlua1xuICB9XG5cbiAgc2V0IHNob3dMaW5lQnJlYWtzKHZhbHVlOiB1bmtub3duKSB7XG4gICAgdGhpcy4jc2V0Qm9vbGVhbk9wdGlvbihcInNob3dMaW5lQnJlYWtzXCIsIHZhbHVlKVxuICB9XG5cbiAgZ2V0IHNob3dMaW5lQnJlYWtzKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLiNvcHRpb25zLnNob3dMaW5lQnJlYWtzXG4gIH1cblxuICBzZXQgc2hvd0luZGVudEd1aWRlcyh2YWx1ZTogdW5rbm93bikge1xuICAgIHRoaXMuI3NldEJvb2xlYW5PcHRpb24oXCJzaG93SW5kZW50R3VpZGVzXCIsIHZhbHVlKVxuICB9XG5cbiAgZ2V0IHNob3dJbmRlbnRHdWlkZXMoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuI29wdGlvbnMuc2hvd0luZGVudEd1aWRlc1xuICB9XG5cbiAgc2V0IHByZXNlcnZlRXhwYW5kZWQodmFsdWU6IHVua25vd24pIHtcbiAgICB0aGlzLiNzZXRCb29sZWFuT3B0aW9uKFwicHJlc2VydmVFeHBhbmRlZFwiLCB2YWx1ZSlcbiAgfVxuXG4gIGdldCBwcmVzZXJ2ZUV4cGFuZGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLiNvcHRpb25zLnByZXNlcnZlRXhwYW5kZWRcbiAgfVxuXG4gIHNldCBleHBhbmRFbXB0eSh2YWx1ZTogdW5rbm93bikge1xuICAgIHRoaXMuI3NldEJvb2xlYW5PcHRpb24oXCJleHBhbmRFbXB0eVwiLCB2YWx1ZSwgdHJ1ZSlcbiAgfVxuXG4gIGdldCBleHBhbmRFbXB0eSgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy4jb3B0aW9ucy5leHBhbmRFbXB0eVxuICB9XG5cbiAgc2V0IGNvcHlXaXRoS2V5KHZhbHVlOiB1bmtub3duKSB7XG4gICAgdGhpcy4jc2V0Qm9vbGVhbk9wdGlvbihcImNvcHlXaXRoS2V5XCIsIHZhbHVlKVxuICB9XG5cbiAgZ2V0IGNvcHlXaXRoS2V5KCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLiNvcHRpb25zLmNvcHlXaXRoS2V5XG4gIH1cblxuICBzZXQgcmVhZG9ubHkodmFsdWU6IHVua25vd24pIHtcbiAgICB0aGlzLiNzZXRCb29sZWFuT3B0aW9uKFwicmVhZG9ubHlcIiwgdmFsdWUpXG4gIH1cblxuICBnZXQgcmVhZG9ubHkoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuI29wdGlvbnMucmVhZG9ubHlcbiAgfVxuXG4gIHNldCBlbmFibGVVbmRvKHZhbHVlOiB1bmtub3duKSB7XG4gICAgdGhpcy4jc2V0Qm9vbGVhbk9wdGlvbihcImVuYWJsZVVuZG9cIiwgdmFsdWUpXG4gIH1cblxuICBnZXQgZW5hYmxlVW5kbygpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy4jb3B0aW9ucy5lbmFibGVVbmRvXG4gIH1cblxuICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgLy8gUHVibGljIG1ldGhvZHNcbiAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbiAgZ2V0RGF0YSgpOiBKc29uVmFsdWUge1xuICAgIHJldHVybiB0aGlzLiNkb2N1bWVudC5yb290XG4gIH1cblxuICBnZXREYXRhQXNUZXh0KGluZGVudDogbnVtYmVyID0gdGhpcy4jb3B0aW9ucy5pbmRlbnQpOiBzdHJpbmcge1xuICAgIGNvbnN0IHNwYWNlcyA9IE51bWJlci5pc0Zpbml0ZShpbmRlbnQpID8gTWF0aC5tYXgoMCwgTWF0aC5mbG9vcihpbmRlbnQpKSA6IHRoaXMuI29wdGlvbnMuaW5kZW50XG4gICAgcmV0dXJuIEpTT04uc3RyaW5naWZ5KHRoaXMuI2RvY3VtZW50LnJvb3QsIG51bGwsIHNwYWNlcykgPz8gXCJudWxsXCJcbiAgfVxuXG4gIGRvd25sb2FkKGZpbGVuYW1lID0gXCJkYXRhLmpzb25cIiwgaW5kZW50OiBudW1iZXIgPSB0aGlzLiNvcHRpb25zLmluZGVudCk6IHZvaWQge1xuICAgIGlmIChcbiAgICAgIHR5cGVvZiBkb2N1bWVudCA9PT0gXCJ1bmRlZmluZWRcIiB8fFxuICAgICAgdHlwZW9mIEJsb2IgPT09IFwidW5kZWZpbmVkXCIgfHxcbiAgICAgIHR5cGVvZiBVUkwgPT09IFwidW5kZWZpbmVkXCIgfHxcbiAgICAgIHR5cGVvZiBVUkwuY3JlYXRlT2JqZWN0VVJMICE9PSBcImZ1bmN0aW9uXCJcbiAgICApIHtcbiAgICAgIHRoaXMuI3dhcm4oXCJkb3dubG9hZDogZmlsZSBkb3dubG9hZHMgYXJlIG5vdCBzdXBwb3J0ZWQgaW4gdGhpcyBlbnZpcm9ubWVudFwiKVxuICAgICAgcmV0dXJuXG4gICAgfVxuXG4gICAgY29uc3QgYmxvYiA9IG5ldyBCbG9iKFt0aGlzLmdldERhdGFBc1RleHQoaW5kZW50KV0sIHsgdHlwZTogXCJhcHBsaWNhdGlvbi9qc29uXCIgfSlcbiAgICBjb25zdCB1cmwgPSBVUkwuY3JlYXRlT2JqZWN0VVJMKGJsb2IpXG4gICAgY29uc3QgbGluayA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJhXCIpXG4gICAgbGluay5ocmVmID0gdXJsXG4gICAgbGluay5kb3dubG9hZCA9IGZpbGVuYW1lXG4gICAgbGluay5zdHlsZS5kaXNwbGF5ID0gXCJub25lXCJcbiAgICBkb2N1bWVudC5ib2R5LmFwcGVuZENoaWxkKGxpbmspXG4gICAgbGluay5jbGljaygpXG4gICAgbGluay5yZW1vdmUoKVxuICAgIHNldFRpbWVvdXQoKCkgPT4gVVJMLnJldm9rZU9iamVjdFVSTD8uKHVybCksIDApXG4gIH1cblxuICBnZXQgaXNEaXJ0eSgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy4jZGlydHlcbiAgfVxuXG4gIG1hcmtDbGVhbigpOiB2b2lkIHtcbiAgICB0aGlzLiNjbGVhblN0YXRlID0gdGhpcy4jaGlzdG9yeS5jdXJyZW50U3RhdGVcbiAgICB0aGlzLiNzeW5jRGlydHkoKVxuICB9XG5cbiAgc2V0RGF0YSh2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICAgIHRoaXMuI2xvYWQodmFsdWUsIHRydWUpXG4gIH1cblxuICBnZXRWYWx1ZShwb2ludGVyOiBzdHJpbmcpOiBKc29uVmFsdWUge1xuICAgIHJldHVybiB0aGlzLiNkb2N1bWVudC5nZXQocG9pbnRlcilcbiAgfVxuXG4gIHNldFZhbHVlKHBvaW50ZXI6IHN0cmluZywgdmFsdWU6IEpzb25WYWx1ZSk6IHZvaWQge1xuICAgIGlmICghdGhpcy4jaXNKc29uKHZhbHVlKSkgcmV0dXJuXG4gICAgdHJ5IHtcbiAgICAgIHRoaXMuI2NvbW1pdFZhbHVlKHBvaW50ZXIsIGNsb25lSnNvblZhbHVlKHZhbHVlKSlcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgdGhpcy4jd2FybihgdmFsdWU6ICR7KGVycm9yIGFzIEVycm9yKS5tZXNzYWdlfWApXG4gICAgfVxuICB9XG5cbiAgaW5zZXJ0KHBvaW50ZXI6IHN0cmluZywgdmFsdWU6IEpzb25WYWx1ZSk6IHZvaWQge1xuICAgIGlmICghdGhpcy4jaXNKc29uKHZhbHVlKSkgcmV0dXJuXG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGluc2VydGVkID0gY2xvbmVKc29uVmFsdWUodmFsdWUpXG4gICAgICBjb25zdCBwYXJlbnQgPSBwYXJlbnRQb2ludGVyKHBvaW50ZXIpXG4gICAgICBjb25zdCBvcGVyYXRpb24gPSB0aGlzLiNkb2N1bWVudC5pbnNlcnQocG9pbnRlciwgaW5zZXJ0ZWQpXG4gICAgICB0aGlzLiNyZWNvcmQob3BlcmF0aW9uKVxuICAgICAgdGhpcy4jcmVuZGVyZXIuc2V0Um9vdCh0aGlzLiNkb2N1bWVudC5yb290KVxuICAgICAgdGhpcy4jcmVuZGVyZXIucmVmcmVzaFJvdyhwYXJlbnQpXG4gICAgICB0aGlzLiNyZW5kZXJlci5leHBhbmRUbyhvcGVyYXRpb24ucG9pbnRlcilcbiAgICAgIHRoaXMuI3JlbmRlcmVyLnNldFNlbGVjdGlvbihvcGVyYXRpb24ucG9pbnRlciwgeyBlbWl0OiBmYWxzZSB9KVxuICAgICAgdGhpcy4jZW1pdENoYW5nZShcImluc2VydFwiLCBvcGVyYXRpb24ucG9pbnRlciwgaW5zZXJ0ZWQpXG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIHRoaXMuI3dhcm4oYGluc2VydDogJHsoZXJyb3IgYXMgRXJyb3IpLm1lc3NhZ2V9YClcbiAgICB9XG4gIH1cblxuICByZW1vdmVWYWx1ZShwb2ludGVyOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLiNkZWxldGVQb2ludGVyKHBvaW50ZXIpXG4gIH1cblxuICByZW5hbWVLZXkocG9pbnRlcjogc3RyaW5nLCBuZXh0S2V5OiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLiNjb21taXRLZXkocG9pbnRlciwgbmV4dEtleSlcbiAgfVxuXG4gIHVuZG8oKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLiNvcHRpb25zLmVuYWJsZVVuZG8pIHJldHVyblxuICAgIGNvbnN0IG9wZXJhdGlvbiA9IHRoaXMuI2hpc3RvcnkudW5kbygpXG4gICAgaWYgKCFvcGVyYXRpb24pIHJldHVyblxuICAgIHRyeSB7XG4gICAgICB0aGlzLiNkb2N1bWVudC5yZXZlcnQob3BlcmF0aW9uKVxuICAgICAgdGhpcy4jcmVuZGVyZXIuc2V0Um9vdCh0aGlzLiNkb2N1bWVudC5yb290KVxuICAgICAgdGhpcy4jcmVuZGVyZXIucmVuZGVyKClcbiAgICAgIHRoaXMuI3N5bmNIaXN0b3J5U3RhdGUoKVxuICAgICAgdGhpcy4jc3luY0RpcnR5KClcbiAgICAgIHRoaXMuI2VtaXRPcGVyYXRpb25DaGFuZ2Uob3BlcmF0aW9uLCBcInVuZG9cIilcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgdGhpcy4jd2FybihgdW5kbzogJHsoZXJyb3IgYXMgRXJyb3IpLm1lc3NhZ2V9YClcbiAgICB9XG4gIH1cblxuICByZWRvKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy4jb3B0aW9ucy5lbmFibGVVbmRvKSByZXR1cm5cbiAgICBjb25zdCBvcGVyYXRpb24gPSB0aGlzLiNoaXN0b3J5LnJlZG8oKVxuICAgIGlmICghb3BlcmF0aW9uKSByZXR1cm5cbiAgICB0cnkge1xuICAgICAgdGhpcy4jZG9jdW1lbnQuYXBwbHkob3BlcmF0aW9uKVxuICAgICAgdGhpcy4jcmVuZGVyZXIuc2V0Um9vdCh0aGlzLiNkb2N1bWVudC5yb290KVxuICAgICAgdGhpcy4jcmVuZGVyZXIucmVuZGVyKClcbiAgICAgIHRoaXMuI3N5bmNIaXN0b3J5U3RhdGUoKVxuICAgICAgdGhpcy4jc3luY0RpcnR5KClcbiAgICAgIHRoaXMuI2VtaXRPcGVyYXRpb25DaGFuZ2Uob3BlcmF0aW9uLCBcInJlZG9cIilcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgdGhpcy4jd2FybihgcmVkbzogJHsoZXJyb3IgYXMgRXJyb3IpLm1lc3NhZ2V9YClcbiAgICB9XG4gIH1cblxuICBleHBhbmRBbGwoKTogdm9pZCB7XG4gICAgdGhpcy5leHBhbmRlZCA9IHRydWVcbiAgfVxuXG4gIGNvbGxhcHNlQWxsKCk6IHZvaWQge1xuICAgIHRoaXMuZXhwYW5kZWQgPSAwXG4gIH1cblxuICBleHBhbmRUbyhwb2ludGVyOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0cnkge1xuICAgICAgdGhpcy4jcmVuZGVyZXIuZXhwYW5kVG8ocG9pbnRlcilcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgdGhpcy4jd2FybihgZXhwYW5kVG86ICR7KGVycm9yIGFzIEVycm9yKS5tZXNzYWdlfWApXG4gICAgfVxuICB9XG5cbiAgc2VsZWN0KHBvaW50ZXI6IHN0cmluZyk6IHZvaWQge1xuICAgIHRyeSB7XG4gICAgICB0aGlzLiNyZW5kZXJlci5leHBhbmRUbyhwb2ludGVyKVxuICAgICAgdGhpcy4jcmVuZGVyZXIuc2V0U2VsZWN0aW9uKHBvaW50ZXIsIHsgZm9jdXM6IHRydWUsIGVtaXQ6IHRydWUgfSlcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgdGhpcy4jd2Fybihgc2VsZWN0OiAkeyhlcnJvciBhcyBFcnJvcikubWVzc2FnZX1gKVxuICAgIH1cbiAgfVxuXG4gIGJlZ2luRWRpdChwb2ludGVyOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0cnkge1xuICAgICAgdGhpcy4jcmVuZGVyZXIuZXhwYW5kVG8ocG9pbnRlcilcbiAgICAgIHRoaXMuI3JlbmRlcmVyLmJlZ2luRWRpdFZhbHVlKHBvaW50ZXIpXG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIHRoaXMuI3dhcm4oYGJlZ2luRWRpdDogJHsoZXJyb3IgYXMgRXJyb3IpLm1lc3NhZ2V9YClcbiAgICB9XG4gIH1cblxuICBzZWFyY2godGVybTogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy4jcmVuZGVyZXIuc2VhcmNoKHRlcm0pXG4gIH1cblxuICBjbGVhclNlYXJjaCgpOiB2b2lkIHtcbiAgICB0aGlzLiNyZW5kZXJlci5zZWFyY2goXCJcIilcbiAgfVxuXG4gIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuICAvLyBMaWZlY3ljbGVcbiAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbiAgY29ubmVjdGVkQ2FsbGJhY2soKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuI2hhc0RhdGEpIHJldHVyblxuICAgIGNvbnN0IGNvbnRlbnQgPSB0aGlzLnRleHRDb250ZW50Py50cmltKCkgPz8gXCJcIlxuICAgIGlmIChjb250ZW50KSB7XG4gICAgICB0aGlzLnRleHRDb250ZW50ID0gXCJcIlxuICAgICAgdGhpcy5kYXRhID0gY29udGVudFxuICAgIH1cbiAgfVxuXG4gIGRpc2Nvbm5lY3RlZENhbGxiYWNrKCk6IHZvaWQge1xuICAgIHRoaXMuI3JlbmRlcmVyLmRlc3Ryb3koKVxuICB9XG5cbiAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG4gIC8vIEludGVybmFsIHN0YXRlIGhlbHBlcnNcbiAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXG5cbiAgI3NldEJvb2xlYW5PcHRpb24obmFtZTogQm9vbGVhbk9wdGlvbk5hbWUsIHZhbHVlOiB1bmtub3duLCByZVJlbmRlciA9IGZhbHNlKTogdm9pZCB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHBhcnNlZCA9IHZhbGlkYXRlQm9vbGVhbih2YWx1ZSlcbiAgICAgIGlmICh0aGlzLiNvcHRpb25zW25hbWVdID09PSBwYXJzZWQpIHJldHVyblxuICAgICAgdGhpcy4jb3B0aW9uc1tuYW1lXSA9IHBhcnNlZFxuICAgICAgdGhpcy4jcmVuZGVyZXIuc2V0T3B0aW9ucyh0aGlzLiNvcHRpb25zKVxuICAgICAgaWYgKHJlUmVuZGVyKSB0aGlzLiNyZW5kZXJlci5yZW5kZXIoKVxuICAgICAgdGhpcy4jc3luY0hpc3RvcnlTdGF0ZSgpXG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIHRoaXMuI3dhcm4oYCR7bmFtZX06ICR7KGVycm9yIGFzIEVycm9yKS5tZXNzYWdlfWApXG4gICAgfVxuICB9XG5cbiAgI2FwcGx5RGVmYXVsdChhdHRyaWJ1dGU6IHN0cmluZyk6IHZvaWQge1xuICAgIHN3aXRjaCAoYXR0cmlidXRlKSB7XG4gICAgICBjYXNlIFwiaW5kZW50XCI6XG4gICAgICAgIHRoaXMuaW5kZW50ID0gREVGQVVMVF9PUFRJT05TLmluZGVudFxuICAgICAgICByZXR1cm5cbiAgICAgIGNhc2UgXCJleHBhbmRlZFwiOlxuICAgICAgICB0aGlzLmV4cGFuZGVkID0gREVGQVVMVF9PUFRJT05TLmV4cGFuZGVkXG4gICAgICAgIHJldHVyblxuICAgICAgY2FzZSBcInRoZW1lXCI6XG4gICAgICAgIHRoaXMudGhlbWUgPSBERUZBVUxUX09QVElPTlMudGhlbWVcbiAgICAgICAgcmV0dXJuXG4gICAgICBjYXNlIFwic2hvdy1kYXRhLXR5cGVzXCI6XG4gICAgICAgIHRoaXMuc2hvd0RhdGFUeXBlcyA9IERFRkFVTFRfT1BUSU9OUy5zaG93RGF0YVR5cGVzXG4gICAgICAgIHJldHVyblxuICAgICAgY2FzZSBcInNob3ctdG9vbGJhclwiOlxuICAgICAgICB0aGlzLnNob3dUb29sYmFyID0gREVGQVVMVF9PUFRJT05TLnNob3dUb29sYmFyXG4gICAgICAgIHJldHVyblxuICAgICAgY2FzZSBcImV4cGFuZC1pY29uLXR5cGVcIjpcbiAgICAgICAgdGhpcy5leHBhbmRJY29uVHlwZSA9IERFRkFVTFRfT1BUSU9OUy5leHBhbmRJY29uVHlwZVxuICAgICAgICByZXR1cm5cbiAgICAgIGNhc2UgXCJzaG93LWNvcHlcIjpcbiAgICAgICAgdGhpcy5zaG93Q29weSA9IERFRkFVTFRfT1BUSU9OUy5zaG93Q29weVxuICAgICAgICByZXR1cm5cbiAgICAgIGNhc2UgXCJzaG93LXNpemVcIjpcbiAgICAgICAgdGhpcy5zaG93U2l6ZSA9IERFRkFVTFRfT1BUSU9OUy5zaG93U2l6ZVxuICAgICAgICByZXR1cm5cbiAgICAgIGNhc2UgXCJzaG93LWxpbmtcIjpcbiAgICAgICAgdGhpcy5zaG93TGluayA9IERFRkFVTFRfT1BUSU9OUy5zaG93TGlua1xuICAgICAgICByZXR1cm5cbiAgICAgIGNhc2UgXCJzaG93LWxpbmUtYnJlYWtzXCI6XG4gICAgICAgIHRoaXMuc2hvd0xpbmVCcmVha3MgPSBERUZBVUxUX09QVElPTlMuc2hvd0xpbmVCcmVha3NcbiAgICAgICAgcmV0dXJuXG4gICAgICBjYXNlIFwic2hvdy1pbmRlbnQtZ3VpZGVzXCI6XG4gICAgICAgIHRoaXMuc2hvd0luZGVudEd1aWRlcyA9IERFRkFVTFRfT1BUSU9OUy5zaG93SW5kZW50R3VpZGVzXG4gICAgICAgIHJldHVyblxuICAgICAgY2FzZSBcInByZXNlcnZlLWV4cGFuZGVkXCI6XG4gICAgICAgIHRoaXMucHJlc2VydmVFeHBhbmRlZCA9IERFRkFVTFRfT1BUSU9OUy5wcmVzZXJ2ZUV4cGFuZGVkXG4gICAgICAgIHJldHVyblxuICAgICAgY2FzZSBcImV4cGFuZC1lbXB0eVwiOlxuICAgICAgICB0aGlzLmV4cGFuZEVtcHR5ID0gREVGQVVMVF9PUFRJT05TLmV4cGFuZEVtcHR5XG4gICAgICAgIHJldHVyblxuICAgICAgY2FzZSBcImNvcHktd2l0aC1rZXlcIjpcbiAgICAgICAgdGhpcy5jb3B5V2l0aEtleSA9IERFRkFVTFRfT1BUSU9OUy5jb3B5V2l0aEtleVxuICAgICAgICByZXR1cm5cbiAgICAgIGNhc2UgXCJyZWFkb25seVwiOlxuICAgICAgICB0aGlzLnJlYWRvbmx5ID0gREVGQVVMVF9PUFRJT05TLnJlYWRvbmx5XG4gICAgICAgIHJldHVyblxuICAgICAgY2FzZSBcImVuYWJsZS11bmRvXCI6XG4gICAgICAgIHRoaXMuZW5hYmxlVW5kbyA9IERFRkFVTFRfT1BUSU9OUy5lbmFibGVVbmRvXG4gICAgICAgIHJldHVyblxuICAgICAgY2FzZSBcIm1heC11bmRvLXN0ZXBzXCI6XG4gICAgICAgIHRoaXMubWF4VW5kb1N0ZXBzID0gREVGQVVMVF9PUFRJT05TLm1heFVuZG9TdGVwc1xuICAgICAgICByZXR1cm5cbiAgICAgIGNhc2UgXCJhcnJheS1jaHVuay1zaXplXCI6XG4gICAgICAgIHRoaXMuYXJyYXlDaHVua1NpemUgPSBERUZBVUxUX09QVElPTlMuYXJyYXlDaHVua1NpemVcbiAgICAgICAgcmV0dXJuXG4gICAgICBkZWZhdWx0OlxuICAgICAgICByZXR1cm5cbiAgICB9XG4gIH1cblxuICAjYXBwbHlUaGVtZSh0aGVtZTogc3RyaW5nIHwgVGhlbWVEZWZpbml0aW9uKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuI3RoZW1lQXBwbGllZCAmJiB0aGlzLiNvcHRpb25zLnRoZW1lID09PSB0aGVtZSkgcmV0dXJuXG5cbiAgICB0cnkge1xuICAgICAgbGV0IHJlc29sdmVkOiBzdHJpbmcgfCBUaGVtZURlZmluaXRpb24gPSB0aGVtZVxuICAgICAgaWYgKHR5cGVvZiB0aGVtZSA9PT0gXCJzdHJpbmdcIikge1xuICAgICAgICAvLyBUaGVtZSBhdHRyaWJ1dGVzIG1heSBjb250YWluIGEgSlNPTiBwYWxldHRlLCBsaWtlIHRoZSB2aWV3ZXIuXG4gICAgICAgIGNvbnN0IHRyaW1tZWQgPSB0aGVtZS50cmltKClcbiAgICAgICAgaWYgKHRyaW1tZWQuc3RhcnRzV2l0aChcIntcIikpIHtcbiAgICAgICAgICBjb25zdCBwYXJzZWQ6IHVua25vd24gPSBKU09OLnBhcnNlKHRyaW1tZWQpXG4gICAgICAgICAgaWYgKHBhcnNlZCAmJiB0eXBlb2YgcGFyc2VkID09PSBcIm9iamVjdFwiICYmICFBcnJheS5pc0FycmF5KHBhcnNlZCkpIHtcbiAgICAgICAgICAgIHJlc29sdmVkID0gcGFyc2VkIGFzIFRoZW1lRGVmaW5pdGlvblxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBjb25zdCBjc3MgPSBgJHt0aGVtZVN0eWxlcyhyZXNvbHZlZCl9Omhvc3R7LS1qZS1mZzoke3RoZW1lRm9yZWdyb3VuZENvbG9yKHJlc29sdmVkKX07fWBcbiAgICAgIGlmICh0aGlzLiN0aGVtZVNoZWV0KSB7XG4gICAgICAgIHRoaXMuI3RoZW1lU2hlZXQucmVwbGFjZVN5bmMoY3NzKVxuICAgICAgfSBlbHNlIGlmICh0aGlzLiN0aGVtZVN0eWxlRWxlbWVudCkge1xuICAgICAgICB0aGlzLiN0aGVtZVN0eWxlRWxlbWVudC50ZXh0Q29udGVudCA9IGNzc1xuICAgICAgfVxuICAgICAgdGhpcy4jb3B0aW9ucy50aGVtZSA9IHJlc29sdmVkXG4gICAgICB0aGlzLiN0aGVtZUFwcGxpZWQgPSB0cnVlXG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIHRoaXMuI3dhcm4oYHRoZW1lOiAkeyhlcnJvciBhcyBFcnJvcikubWVzc2FnZX1gKVxuICAgIH1cbiAgfVxuXG4gICNsb2FkKHZhbHVlOiB1bmtub3duLCByZXNldEhpc3Rvcnk6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBpZiAodmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgdGhpcy4jZG9jdW1lbnQgPSBuZXcgSnNvbkRvY3VtZW50KG51bGwpXG4gICAgICB0aGlzLiNpbml0aWFsRGF0YSA9IHVuZGVmaW5lZFxuICAgICAgdGhpcy4jaGFzRGF0YSA9IGZhbHNlXG4gICAgICBpZiAocmVzZXRIaXN0b3J5KSB0aGlzLiNoaXN0b3J5LmNsZWFyKClcbiAgICAgIHRoaXMuI2NsZWFuU3RhdGUgPSB0aGlzLiNoaXN0b3J5LmN1cnJlbnRTdGF0ZVxuICAgICAgdGhpcy4jcmVuZGVyZXIuc2V0Um9vdCh1bmRlZmluZWQpXG4gICAgICB0aGlzLiNyZW5kZXJlci5zZXREYXRhKHVuZGVmaW5lZCwgdGhpcy4jb3B0aW9ucy5wcmVzZXJ2ZUV4cGFuZGVkKVxuICAgICAgdGhpcy4jc3luY0hpc3RvcnlTdGF0ZSgpXG4gICAgICB0aGlzLiNzeW5jRGlydHkoKVxuICAgICAgcmV0dXJuXG4gICAgfVxuXG4gICAgbGV0IGRvY3VtZW50VmFsdWU6IEpzb25WYWx1ZVxuICAgIHRyeSB7XG4gICAgICBjb25zdCBwYXJzZWQgPSB0aGlzLiNwYXJzZURhdGEodmFsdWUpXG4gICAgICBhc3NlcnRKc29uVmFsdWUocGFyc2VkKVxuICAgICAgaWYgKHRoaXMuI2hhc0RhdGEgJiYgSlNPTi5zdHJpbmdpZnkocGFyc2VkKSA9PT0gSlNPTi5zdHJpbmdpZnkodGhpcy4jZG9jdW1lbnQucm9vdCkpIHtcbiAgICAgICAgcmV0dXJuXG4gICAgICB9XG4gICAgICBkb2N1bWVudFZhbHVlID0gdHlwZW9mIHZhbHVlID09PSBcInN0cmluZ1wiID8gcGFyc2VkIDogY2xvbmVKc29uVmFsdWUocGFyc2VkKVxuICAgICAgdGhpcy4jaW5pdGlhbERhdGEgPSBjbG9uZUpzb25WYWx1ZShkb2N1bWVudFZhbHVlKVxuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICB0aGlzLiN3YXJuKGBkYXRhOiAkeyhlcnJvciBhcyBFcnJvcikubWVzc2FnZX1gKVxuICAgICAgcmV0dXJuXG4gICAgfVxuXG4gICAgdGhpcy4jZG9jdW1lbnQgPSBuZXcgSnNvbkRvY3VtZW50KGRvY3VtZW50VmFsdWUpXG4gICAgaWYgKHJlc2V0SGlzdG9yeSkgdGhpcy4jaGlzdG9yeS5jbGVhcigpXG4gICAgdGhpcy4jY2xlYW5TdGF0ZSA9IHRoaXMuI2hpc3RvcnkuY3VycmVudFN0YXRlXG4gICAgdGhpcy4jaGFzRGF0YSA9IHRydWVcbiAgICB0aGlzLiNyZW5kZXJlci5zZXRSb290KGRvY3VtZW50VmFsdWUpXG4gICAgdGhpcy4jcmVuZGVyZXIuc2V0RGF0YShkb2N1bWVudFZhbHVlLCB0aGlzLiNvcHRpb25zLnByZXNlcnZlRXhwYW5kZWQpXG4gICAgdGhpcy4jc3luY0hpc3RvcnlTdGF0ZSgpXG4gICAgdGhpcy4jc3luY0RpcnR5KClcbiAgfVxuXG4gICNwYXJzZURhdGEodmFsdWU6IHVua25vd24pOiBKc29uVmFsdWUge1xuICAgIGlmICh2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkKSByZXR1cm4gbnVsbFxuICAgIGlmICh0eXBlb2YgdmFsdWUgPT09IFwic3RyaW5nXCIpIHtcbiAgICAgIGNvbnN0IHRyaW1tZWQgPSB2YWx1ZS50cmltKClcbiAgICAgIGlmICh0cmltbWVkID09PSBcIlwiKSByZXR1cm4gXCJcIlxuICAgICAgdHJ5IHtcbiAgICAgICAgcmV0dXJuIEpTT04ucGFyc2UodHJpbW1lZCkgYXMgSnNvblZhbHVlXG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuIHZhbHVlXG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiB2YWx1ZSBhcyBKc29uVmFsdWVcbiAgfVxuXG4gICNpc0pzb24odmFsdWU6IHVua25vd24pOiB2YWx1ZSBpcyBKc29uVmFsdWUge1xuICAgIHRyeSB7XG4gICAgICBhc3NlcnRKc29uVmFsdWUodmFsdWUpXG4gICAgICByZXR1cm4gdHJ1ZVxuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICB0aGlzLiN3YXJuKGB2YWx1ZTogJHsoZXJyb3IgYXMgRXJyb3IpLm1lc3NhZ2V9YClcbiAgICAgIHJldHVybiBmYWxzZVxuICAgIH1cbiAgfVxuXG4gICNyZWNvcmQob3BlcmF0aW9uOiBPcGVyYXRpb24pOiB2b2lkIHtcbiAgICB0aGlzLiNoaXN0b3J5LnB1c2gob3BlcmF0aW9uKVxuICAgIHRoaXMuI3N5bmNIaXN0b3J5U3RhdGUoKVxuICAgIHRoaXMuI3N5bmNEaXJ0eSgpXG4gIH1cblxuICAjc3luY0hpc3RvcnlTdGF0ZSgpOiB2b2lkIHtcbiAgICBjb25zdCBhbGxvd0hpc3RvcnkgPSB0aGlzLiNvcHRpb25zLmVuYWJsZVVuZG8gJiYgIXRoaXMuI29wdGlvbnMucmVhZG9ubHlcbiAgICB0aGlzLiNyZW5kZXJlci5zZXRIaXN0b3J5U3RhdGUoYWxsb3dIaXN0b3J5ICYmIHRoaXMuI2hpc3RvcnkuY2FuVW5kbywgYWxsb3dIaXN0b3J5ICYmIHRoaXMuI2hpc3RvcnkuY2FuUmVkbylcbiAgfVxuXG4gICNzeW5jRGlydHkoKTogdm9pZCB7XG4gICAgY29uc3QgZGlydHkgPSB0aGlzLiNoaXN0b3J5LmN1cnJlbnRTdGF0ZSAhPT0gdGhpcy4jY2xlYW5TdGF0ZVxuICAgIGlmIChkaXJ0eSA9PT0gdGhpcy4jZGlydHkpIHJldHVyblxuICAgIHRoaXMuI2RpcnR5ID0gZGlydHlcbiAgICB0aGlzLiNlbWl0RGlydHkoZGlydHkpXG4gIH1cblxuICAjd2FybihtZXNzYWdlOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zb2xlLndhcm4oYEpzb25FZGl0b3Ike3RoaXMuaWQgPyBgICgke3RoaXMuaWR9KWAgOiBcIlwifTogJHttZXNzYWdlfWApXG4gIH1cblxuICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgLy8gRWRpdGluZyBvcGVyYXRpb25zXG4gIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG4gICNjb21taXRWYWx1ZShwb2ludGVyOiBzdHJpbmcsIHZhbHVlOiBKc29uVmFsdWUpOiB2b2lkIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgcHJldmlvdXMgPSB0aGlzLiNkb2N1bWVudC5nZXQocG9pbnRlcilcbiAgICAgIGlmIChPYmplY3QuaXMocHJldmlvdXMsIHZhbHVlKSkge1xuICAgICAgICB0aGlzLiNyZW5kZXJlci5zZXRTZWxlY3Rpb24ocG9pbnRlciwgeyBlbWl0OiBmYWxzZSB9KVxuICAgICAgICByZXR1cm5cbiAgICAgIH1cbiAgICAgIGNvbnN0IG9wZXJhdGlvbiA9IHRoaXMuI2RvY3VtZW50LnNldChwb2ludGVyLCB2YWx1ZSlcbiAgICAgIHRoaXMuI3JlY29yZChvcGVyYXRpb24pXG4gICAgICB0aGlzLiNyZW5kZXJlci5zZXRSb290KHRoaXMuI2RvY3VtZW50LnJvb3QpXG4gICAgICB0aGlzLiNyZW5kZXJlci51cGRhdGVMZWFmUm93KHBvaW50ZXIpXG4gICAgICB0aGlzLiNyZW5kZXJlci5zZXRTZWxlY3Rpb24ocG9pbnRlciwgeyBlbWl0OiBmYWxzZSB9KVxuICAgICAgdGhpcy4jZW1pdENoYW5nZShcInVwZGF0ZVwiLCBwb2ludGVyLCB2YWx1ZSwgb3BlcmF0aW9uLnByZXZpb3VzKVxuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICB0aGlzLiN3YXJuKGB1cGRhdGU6ICR7KGVycm9yIGFzIEVycm9yKS5tZXNzYWdlfWApXG4gICAgfVxuICB9XG5cbiAgI2NvbW1pdEtleShwb2ludGVyOiBzdHJpbmcsIG5leHRLZXk6IHN0cmluZyk6IHZvaWQge1xuICAgIGlmIChuZXh0S2V5ID09PSBcIlwiKSB7XG4gICAgICB0aGlzLiN3YXJuKFwicmVuYW1lOiBBIGtleSBtdXN0IG5vdCBiZSBlbXB0eVwiKVxuICAgICAgcmV0dXJuXG4gICAgfVxuXG4gICAgdHJ5IHtcbiAgICAgIGlmIChsYXN0U2VnbWVudChwb2ludGVyKSA9PT0gbmV4dEtleSkgcmV0dXJuXG4gICAgICBjb25zdCBwYXJlbnQgPSBwYXJlbnRQb2ludGVyKHBvaW50ZXIpXG4gICAgICBjb25zdCB2YWx1ZSA9IHRoaXMuI2RvY3VtZW50LmdldChwb2ludGVyKVxuICAgICAgY29uc3Qgb3BlcmF0aW9uID0gdGhpcy4jZG9jdW1lbnQucmVuYW1lKHBvaW50ZXIsIG5leHRLZXkpXG4gICAgICB0aGlzLiNyZWNvcmQob3BlcmF0aW9uKVxuICAgICAgdGhpcy4jcmVuZGVyZXIuc2V0Um9vdCh0aGlzLiNkb2N1bWVudC5yb290KVxuICAgICAgdGhpcy4jcmVuZGVyZXIucmVmcmVzaFJvdyhwYXJlbnQpXG4gICAgICBjb25zdCBuZXh0UG9pbnRlciA9IGNoaWxkUG9pbnRlcihwYXJlbnQsIG5leHRLZXkpXG4gICAgICB0aGlzLiNyZW5kZXJlci5zZXRTZWxlY3Rpb24obmV4dFBvaW50ZXIsIHsgZW1pdDogZmFsc2UgfSlcbiAgICAgIHRoaXMuI2VtaXRDaGFuZ2UoXCJyZW5hbWVcIiwgbmV4dFBvaW50ZXIsIHZhbHVlKVxuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICB0aGlzLiN3YXJuKGByZW5hbWU6ICR7KGVycm9yIGFzIEVycm9yKS5tZXNzYWdlfWApXG4gICAgfVxuICB9XG5cbiAgI2FkZENoaWxkKHBvaW50ZXI6IHN0cmluZyk6IHZvaWQge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBwYXJlbnQgPSB0aGlzLiNkb2N1bWVudC5nZXQocG9pbnRlcilcbiAgICAgIGNvbnN0IHBhcmVudFBvaW50ZXJWYWx1ZSA9IHBvaW50ZXJcbiAgICAgIGNvbnN0IHZhbHVlOiBKc29uVmFsdWUgPSBcIlwiXG4gICAgICBsZXQga2V5OiBzdHJpbmdcblxuICAgICAgaWYgKEFycmF5LmlzQXJyYXkocGFyZW50KSkge1xuICAgICAgICBrZXkgPSBTdHJpbmcocGFyZW50Lmxlbmd0aClcbiAgICAgIH0gZWxzZSBpZiAoaXNKc29uT2JqZWN0KHBhcmVudCkpIHtcbiAgICAgICAga2V5ID0gdW5pcXVlS2V5KHBhcmVudClcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuI3dhcm4oXCJhZGQ6IG9ubHkgb2JqZWN0cyBhbmQgYXJyYXlzIGNhbiBjb250YWluIGNoaWxkcmVuXCIpXG4gICAgICAgIHJldHVyblxuICAgICAgfVxuXG4gICAgICBjb25zdCBuZXdQb2ludGVyID0gY2hpbGRQb2ludGVyKHBhcmVudFBvaW50ZXJWYWx1ZSwga2V5KVxuICAgICAgY29uc3Qgb3BlcmF0aW9uID0gdGhpcy4jZG9jdW1lbnQuaW5zZXJ0KG5ld1BvaW50ZXIsIHZhbHVlKVxuICAgICAgdGhpcy4jcmVjb3JkKG9wZXJhdGlvbilcbiAgICAgIHRoaXMuI3JlbmRlcmVyLnNldFJvb3QodGhpcy4jZG9jdW1lbnQucm9vdClcbiAgICAgIHRoaXMuI3JlbmRlcmVyLnJlZnJlc2hSb3cocGFyZW50UG9pbnRlclZhbHVlKVxuICAgICAgdGhpcy4jcmVuZGVyZXIuZXhwYW5kVG8ob3BlcmF0aW9uLnBvaW50ZXIpXG4gICAgICB0aGlzLiNyZW5kZXJlci5zZXRTZWxlY3Rpb24ob3BlcmF0aW9uLnBvaW50ZXIsIHsgZm9jdXM6IHRydWUsIGVtaXQ6IGZhbHNlIH0pXG4gICAgICB0aGlzLiNlbWl0Q2hhbmdlKFwiaW5zZXJ0XCIsIG9wZXJhdGlvbi5wb2ludGVyLCB2YWx1ZSlcblxuICAgICAgaWYgKEFycmF5LmlzQXJyYXkocGFyZW50KSkge1xuICAgICAgICB0aGlzLiNyZW5kZXJlci5iZWdpbkVkaXRWYWx1ZShvcGVyYXRpb24ucG9pbnRlcilcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuI3JlbmRlcmVyLmJlZ2luRWRpdEtleShvcGVyYXRpb24ucG9pbnRlcilcbiAgICAgIH1cbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgdGhpcy4jd2FybihgYWRkOiAkeyhlcnJvciBhcyBFcnJvcikubWVzc2FnZX1gKVxuICAgIH1cbiAgfVxuXG4gICNkZWxldGVQb2ludGVyKHBvaW50ZXI6IHN0cmluZyk6IHZvaWQge1xuICAgIGlmIChwb2ludGVyID09PSBcIlwiKSB7XG4gICAgICB0aGlzLiN3YXJuKFwiZGVsZXRlOiB0aGUgcm9vdCB2YWx1ZSBjYW5ub3QgYmUgZGVsZXRlZFwiKVxuICAgICAgcmV0dXJuXG4gICAgfVxuXG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHBhcmVudCA9IHBhcmVudFBvaW50ZXIocG9pbnRlcilcbiAgICAgIGNvbnN0IHZhbHVlID0gdGhpcy4jZG9jdW1lbnQuZ2V0KHBvaW50ZXIpXG4gICAgICBjb25zdCBvcGVyYXRpb24gPSB0aGlzLiNkb2N1bWVudC5kZWxldGUocG9pbnRlcilcbiAgICAgIHRoaXMuI3JlY29yZChvcGVyYXRpb24pXG4gICAgICB0aGlzLiNyZW5kZXJlci5zZXRSb290KHRoaXMuI2RvY3VtZW50LnJvb3QpXG4gICAgICB0aGlzLiNyZW5kZXJlci5yZWZyZXNoUm93KHBhcmVudClcbiAgICAgIHRoaXMuI3JlbmRlcmVyLnNldFNlbGVjdGlvbihwYXJlbnQsIHsgZm9jdXM6IHRydWUsIGVtaXQ6IGZhbHNlIH0pXG4gICAgICB0aGlzLiNlbWl0Q2hhbmdlKFwiZGVsZXRlXCIsIHBvaW50ZXIsIHZhbHVlKVxuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICB0aGlzLiN3YXJuKGBkZWxldGU6ICR7KGVycm9yIGFzIEVycm9yKS5tZXNzYWdlfWApXG4gICAgfVxuICB9XG5cbiAgI2R1cGxpY2F0ZShwb2ludGVyOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBpZiAocG9pbnRlciA9PT0gXCJcIikge1xuICAgICAgdGhpcy4jd2FybihcImR1cGxpY2F0ZTogdGhlIHJvb3QgdmFsdWUgY2Fubm90IGJlIGR1cGxpY2F0ZWRcIilcbiAgICAgIHJldHVyblxuICAgIH1cblxuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGNsb25lSnNvblZhbHVlKHRoaXMuI2RvY3VtZW50LmdldChwb2ludGVyKSlcbiAgICAgIGNvbnN0IHBhcmVudCA9IHBhcmVudFBvaW50ZXIocG9pbnRlcilcbiAgICAgIGNvbnN0IHBhcmVudFZhbHVlID0gdGhpcy4jZG9jdW1lbnQuZ2V0KHBhcmVudClcbiAgICAgIGxldCB0YXJnZXQ6IHN0cmluZ1xuXG4gICAgICBpZiAoQXJyYXkuaXNBcnJheShwYXJlbnRWYWx1ZSkpIHtcbiAgICAgICAgdGFyZ2V0ID0gY2hpbGRQb2ludGVyKHBhcmVudCwgTnVtYmVyKGxhc3RTZWdtZW50KHBvaW50ZXIpKSArIDEpXG4gICAgICB9IGVsc2UgaWYgKGlzSnNvbk9iamVjdChwYXJlbnRWYWx1ZSkpIHtcbiAgICAgICAgdGFyZ2V0ID0gY2hpbGRQb2ludGVyKHBhcmVudCwgdW5pcXVlS2V5KHBhcmVudFZhbHVlLCBgJHtsYXN0U2VnbWVudChwb2ludGVyKX1Db3B5YCkpXG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLiN3YXJuKFwiZHVwbGljYXRlOiB1bnN1cHBvcnRlZCBwYXJlbnRcIilcbiAgICAgICAgcmV0dXJuXG4gICAgICB9XG5cbiAgICAgIGNvbnN0IG9wZXJhdGlvbiA9IHRoaXMuI2RvY3VtZW50Lmluc2VydCh0YXJnZXQsIHZhbHVlKVxuICAgICAgdGhpcy4jcmVjb3JkKG9wZXJhdGlvbilcbiAgICAgIHRoaXMuI3JlbmRlcmVyLnNldFJvb3QodGhpcy4jZG9jdW1lbnQucm9vdClcbiAgICAgIHRoaXMuI3JlbmRlcmVyLnJlZnJlc2hSb3cocGFyZW50KVxuICAgICAgdGhpcy4jcmVuZGVyZXIuZXhwYW5kVG8ob3BlcmF0aW9uLnBvaW50ZXIpXG4gICAgICB0aGlzLiNyZW5kZXJlci5zZXRTZWxlY3Rpb24ob3BlcmF0aW9uLnBvaW50ZXIsIHsgZm9jdXM6IHRydWUsIGVtaXQ6IGZhbHNlIH0pXG4gICAgICB0aGlzLiNlbWl0Q2hhbmdlKFwiaW5zZXJ0XCIsIG9wZXJhdGlvbi5wb2ludGVyLCB2YWx1ZSlcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgdGhpcy4jd2FybihgZHVwbGljYXRlOiAkeyhlcnJvciBhcyBFcnJvcikubWVzc2FnZX1gKVxuICAgIH1cbiAgfVxuXG4gICNjaGFuZ2VUeXBlKHBvaW50ZXI6IHN0cmluZywgdHlwZTogSnNvblR5cGUpOiB2b2lkIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgcHJldmlvdXMgPSB0aGlzLiNkb2N1bWVudC5nZXQocG9pbnRlcilcbiAgICAgIGlmIChqc29uVHlwZU9mKHByZXZpb3VzKSA9PT0gdHlwZSkgcmV0dXJuXG4gICAgICBjb25zdCB2YWx1ZSA9IGNvbnZlcnRWYWx1ZShwcmV2aW91cywgdHlwZSlcbiAgICAgIGNvbnN0IG9wZXJhdGlvbiA9IHRoaXMuI2RvY3VtZW50LnNldChwb2ludGVyLCB2YWx1ZSlcbiAgICAgIHRoaXMuI3JlY29yZChvcGVyYXRpb24pXG4gICAgICB0aGlzLiNyZW5kZXJlci5zZXRSb290KHRoaXMuI2RvY3VtZW50LnJvb3QpXG4gICAgICB0aGlzLiNyZW5kZXJlci5yZWZyZXNoUm93KHBvaW50ZXIpXG4gICAgICB0aGlzLiNyZW5kZXJlci5zZXRTZWxlY3Rpb24ocG9pbnRlciwgeyBlbWl0OiBmYWxzZSB9KVxuICAgICAgdGhpcy4jZW1pdENoYW5nZShcInR5cGVjaGFuZ2VcIiwgcG9pbnRlciwgdmFsdWUsIHByZXZpb3VzKVxuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICB0aGlzLiN3YXJuKGB0eXBlOiAkeyhlcnJvciBhcyBFcnJvcikubWVzc2FnZX1gKVxuICAgIH1cbiAgfVxuXG4gICNyZXNldCgpOiB2b2lkIHtcbiAgICBjb25zdCBpbml0aWFsID0gdGhpcy4jaW5pdGlhbERhdGEgPT09IHVuZGVmaW5lZCA/IHVuZGVmaW5lZCA6IGNsb25lSnNvblZhbHVlKHRoaXMuI2luaXRpYWxEYXRhKVxuICAgIHRoaXMuI2RvY3VtZW50ID0gbmV3IEpzb25Eb2N1bWVudChpbml0aWFsID8/IG51bGwpXG4gICAgdGhpcy4jaGlzdG9yeS5jbGVhcigpXG4gICAgdGhpcy4jY2xlYW5TdGF0ZSA9IHRoaXMuI2hpc3RvcnkuY3VycmVudFN0YXRlXG4gICAgdGhpcy4jcmVuZGVyZXIuc2V0Um9vdChpbml0aWFsKVxuICAgIHRoaXMuI3JlbmRlcmVyLnNldERhdGEoaW5pdGlhbCwgdGhpcy4jb3B0aW9ucy5wcmVzZXJ2ZUV4cGFuZGVkKVxuICAgIHRoaXMuI3N5bmNIaXN0b3J5U3RhdGUoKVxuICAgIHRoaXMuI3N5bmNEaXJ0eSgpXG4gICAgdGhpcy4jZW1pdENoYW5nZShcInJlc2V0XCIsIFwiXCIsIHRoaXMuI2RvY3VtZW50LnJvb3QpXG4gIH1cblxuICAvLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cbiAgLy8gRXZlbnRzXG4gIC8vIC0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxuXG4gICNlbWl0Q2hhbmdlKG9wZXJhdGlvbjogQ2hhbmdlT3BlcmF0aW9uLCBwb2ludGVyOiBzdHJpbmcsIHZhbHVlPzogSnNvblZhbHVlLCBwcmV2aW91cz86IEpzb25WYWx1ZSk6IHZvaWQge1xuICAgIGNvbnN0IGRldGFpbDogSnNvbkNoYW5nZURldGFpbCA9IHtcbiAgICAgIG9wZXJhdGlvbixcbiAgICAgIHBvaW50ZXIsXG4gICAgICBkYXRhOiB0aGlzLiNkb2N1bWVudC5yb290LFxuICAgIH1cbiAgICBpZiAodmFsdWUgIT09IHVuZGVmaW5lZCkgZGV0YWlsLnZhbHVlID0gdmFsdWVcbiAgICBpZiAocHJldmlvdXMgIT09IHVuZGVmaW5lZCkgZGV0YWlsLnByZXZpb3VzID0gcHJldmlvdXNcbiAgICB0aGlzLmRpc3BhdGNoRXZlbnQobmV3IEN1c3RvbUV2ZW50PEpzb25DaGFuZ2VEZXRhaWw+KFwianNvbi1jaGFuZ2VcIiwgeyBkZXRhaWwsIGJ1YmJsZXM6IHRydWUsIGNvbXBvc2VkOiB0cnVlIH0pKVxuICB9XG5cbiAgI2VtaXRPcGVyYXRpb25DaGFuZ2Uob3BlcmF0aW9uOiBPcGVyYXRpb24sIHR5cGU6IFwidW5kb1wiIHwgXCJyZWRvXCIpOiB2b2lkIHtcbiAgICBjb25zdCBwb2ludGVyID0gb3BlcmF0aW9uUG9pbnRlcihvcGVyYXRpb24sIHR5cGUpXG4gICAgbGV0IHZhbHVlOiBKc29uVmFsdWUgfCB1bmRlZmluZWRcbiAgICB0cnkge1xuICAgICAgdmFsdWUgPSB0aGlzLiNkb2N1bWVudC5nZXQocG9pbnRlcilcbiAgICB9IGNhdGNoIHtcbiAgICAgIHZhbHVlID0gdW5kZWZpbmVkXG4gICAgfVxuICAgIHRoaXMuI2VtaXRDaGFuZ2UodHlwZSwgcG9pbnRlciwgdmFsdWUpXG4gIH1cblxuICAjZW1pdElucHV0KHBvaW50ZXI6IHN0cmluZywgcmF3OiBzdHJpbmcsIHZhbHVlOiBKc29uVmFsdWUgfCB1bmRlZmluZWQsIHZhbGlkOiBib29sZWFuKTogdm9pZCB7XG4gICAgY29uc3QgZGV0YWlsOiBKc29uSW5wdXREZXRhaWwgPSB7IHBvaW50ZXIsIHJhdywgdmFsaWQgfVxuICAgIGlmICh2YWx1ZSAhPT0gdW5kZWZpbmVkKSBkZXRhaWwudmFsdWUgPSB2YWx1ZVxuICAgIHRoaXMuZGlzcGF0Y2hFdmVudChuZXcgQ3VzdG9tRXZlbnQ8SnNvbklucHV0RGV0YWlsPihcImpzb24taW5wdXRcIiwgeyBkZXRhaWwsIGJ1YmJsZXM6IHRydWUsIGNvbXBvc2VkOiB0cnVlIH0pKVxuICB9XG5cbiAgI2VtaXREaXJ0eShkaXJ0eTogYm9vbGVhbik6IHZvaWQge1xuICAgIGNvbnN0IGRldGFpbDogSnNvbkRpcnR5RGV0YWlsID0geyBkaXJ0eSB9XG4gICAgdGhpcy5kaXNwYXRjaEV2ZW50KG5ldyBDdXN0b21FdmVudDxKc29uRGlydHlEZXRhaWw+KFwianNvbi1kaXJ0eVwiLCB7IGRldGFpbCwgYnViYmxlczogdHJ1ZSwgY29tcG9zZWQ6IHRydWUgfSkpXG4gIH1cblxuICAjZW1pdFNlbGVjdGlvbihwb2ludGVyOiBzdHJpbmcgfCBudWxsKTogdm9pZCB7XG4gICAgbGV0IHZhbHVlOiBKc29uVmFsdWUgfCBudWxsID0gbnVsbFxuICAgIGlmIChwb2ludGVyICE9PSBudWxsKSB7XG4gICAgICB0cnkge1xuICAgICAgICB2YWx1ZSA9IHRoaXMuI2RvY3VtZW50LmdldChwb2ludGVyKVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHZhbHVlID0gbnVsbFxuICAgICAgfVxuICAgIH1cbiAgICBjb25zdCBkZXRhaWw6IEpzb25TZWxlY3Rpb25EZXRhaWwgPSB7IHBvaW50ZXIsIHZhbHVlIH1cbiAgICB0aGlzLmRpc3BhdGNoRXZlbnQoXG4gICAgICBuZXcgQ3VzdG9tRXZlbnQ8SnNvblNlbGVjdGlvbkRldGFpbD4oXCJqc29uLXNlbGVjdGlvblwiLCB7IGRldGFpbCwgYnViYmxlczogdHJ1ZSwgY29tcG9zZWQ6IHRydWUgfSlcbiAgICApXG4gIH1cbn1cblxuZnVuY3Rpb24gY29udmVydFZhbHVlKHZhbHVlOiBKc29uVmFsdWUsIHR5cGU6IEpzb25UeXBlKTogSnNvblZhbHVlIHtcbiAgc3dpdGNoICh0eXBlKSB7XG4gICAgY2FzZSBcInN0cmluZ1wiOlxuICAgICAgaWYgKHR5cGVvZiB2YWx1ZSA9PT0gXCJzdHJpbmdcIikgcmV0dXJuIHZhbHVlXG4gICAgICBpZiAoaXNDb250YWluZXIodmFsdWUpKSByZXR1cm4gXCJcIlxuICAgICAgcmV0dXJuIFN0cmluZyh2YWx1ZSlcbiAgICBjYXNlIFwibnVtYmVyXCI6IHtcbiAgICAgIGlmICh0eXBlb2YgdmFsdWUgPT09IFwibnVtYmVyXCIpIHJldHVybiB2YWx1ZVxuICAgICAgaWYgKHR5cGVvZiB2YWx1ZSA9PT0gXCJzdHJpbmdcIikge1xuICAgICAgICBjb25zdCBwYXJzZWQgPSBwYXJzZUpzb25OdW1iZXIodmFsdWUpXG4gICAgICAgIGlmIChwYXJzZWQgIT09IG51bGwpIHJldHVybiBwYXJzZWRcbiAgICAgIH1cbiAgICAgIHJldHVybiAwXG4gICAgfVxuICAgIGNhc2UgXCJib29sZWFuXCI6XG4gICAgICBpZiAodHlwZW9mIHZhbHVlID09PSBcImJvb2xlYW5cIikgcmV0dXJuIHZhbHVlXG4gICAgICBpZiAodHlwZW9mIHZhbHVlID09PSBcInN0cmluZ1wiKSB7XG4gICAgICAgIGlmICh2YWx1ZS50cmltKCkgPT09IFwidHJ1ZVwiKSByZXR1cm4gdHJ1ZVxuICAgICAgICBpZiAodmFsdWUudHJpbSgpID09PSBcImZhbHNlXCIpIHJldHVybiBmYWxzZVxuICAgICAgfVxuICAgICAgcmV0dXJuIEJvb2xlYW4odmFsdWUpXG4gICAgY2FzZSBcIm51bGxcIjpcbiAgICAgIHJldHVybiBudWxsXG4gICAgY2FzZSBcIm9iamVjdFwiOlxuICAgICAgcmV0dXJuIGlzSnNvbk9iamVjdCh2YWx1ZSkgPyB2YWx1ZSA6IHt9XG4gICAgY2FzZSBcImFycmF5XCI6XG4gICAgICByZXR1cm4gQXJyYXkuaXNBcnJheSh2YWx1ZSkgPyB2YWx1ZSA6IFtdXG4gICAgZGVmYXVsdDpcbiAgICAgIHJldHVybiB2YWx1ZVxuICB9XG59XG5cbmZ1bmN0aW9uIG9wZXJhdGlvblBvaW50ZXIob3BlcmF0aW9uOiBPcGVyYXRpb24sIGRpcmVjdGlvbjogXCJ1bmRvXCIgfCBcInJlZG9cIik6IHN0cmluZyB7XG4gIHN3aXRjaCAob3BlcmF0aW9uLmtpbmQpIHtcbiAgICBjYXNlIFwicmVuYW1lXCI6XG4gICAgICByZXR1cm4gY2hpbGRQb2ludGVyKG9wZXJhdGlvbi5wYXJlbnQsIGRpcmVjdGlvbiA9PT0gXCJ1bmRvXCIgPyBvcGVyYXRpb24ucHJldmlvdXNLZXkgOiBvcGVyYXRpb24ubmV4dEtleSlcbiAgICBkZWZhdWx0OlxuICAgICAgcmV0dXJuIG9wZXJhdGlvbi5wb2ludGVyXG4gIH1cbn1cblxuaWYgKHR5cGVvZiBjdXN0b21FbGVtZW50cyAhPT0gXCJ1bmRlZmluZWRcIiAmJiAhY3VzdG9tRWxlbWVudHMuZ2V0KFwiYW5keXBmLWpzb24tZWRpdG9yXCIpKSB7XG4gIGN1c3RvbUVsZW1lbnRzLmRlZmluZShcImFuZHlwZi1qc29uLWVkaXRvclwiLCBKc29uRWRpdG9yKVxufVxuIiwgImltcG9ydCB7IGF2YWlsYWJsZVRoZW1lcywgSnNvbkVkaXRvciwgdHlwZSBFeHBhbmRJY29uVHlwZSwgdHlwZSBKc29uRWRpdG9yT3B0aW9ucywgdHlwZSBKc29uVmFsdWUgfSBmcm9tIFwiLi4vc3JjL2luZGV4XCJcblxuY29uc3QgREVGQVVMVF9PUFRJT05TOiBKc29uRWRpdG9yT3B0aW9ucyA9IHtcbiAgaW5kZW50OiAyLFxuICBleHBhbmRlZDogMixcbiAgdGhlbWU6IFwiZGVmYXVsdC1saWdodFwiLFxuICBzaG93RGF0YVR5cGVzOiB0cnVlLFxuICBzaG93VG9vbGJhcjogdHJ1ZSxcbiAgZXhwYW5kSWNvblR5cGU6IFwiYXJyb3dcIixcbiAgc2hvd0NvcHk6IHRydWUsXG4gIHNob3dTaXplOiB0cnVlLFxuICBzaG93TGluazogdHJ1ZSxcbiAgc2hvd0xpbmVCcmVha3M6IGZhbHNlLFxuICBzaG93SW5kZW50R3VpZGVzOiB0cnVlLFxuICBwcmVzZXJ2ZUV4cGFuZGVkOiBmYWxzZSxcbiAgZXhwYW5kRW1wdHk6IHRydWUsXG4gIGNvcHlXaXRoS2V5OiBmYWxzZSxcbiAgcmVhZG9ubHk6IGZhbHNlLFxuICBlbmFibGVVbmRvOiB0cnVlLFxuICBtYXhVbmRvU3RlcHM6IDIwMCxcbiAgYXJyYXlDaHVua1NpemU6IDEwMCxcbn1cblxuY29uc3QgU0FNUExFOiBKc29uVmFsdWUgPSB7XG4gIG5hbWU6IFwianNvbi1lZGl0b3JcIixcbiAgdmVyc2lvbjogXCIxLjEuMVwiLFxuICBkZXNjcmlwdGlvbjogXCJBIGZhc3QsIGVtYmVkZGFibGUgSlNPTiBlZGl0b3IgYnVpbHQgYXMgYSBXZWIgQ29tcG9uZW50LlwiLFxuICBhY3RpdmU6IHRydWUsXG4gIHN0YXJzOiAxMTMsXG4gIGxpY2Vuc2U6IG51bGwsXG4gIHRhZ3M6IFtcImpzb25cIiwgXCJlZGl0b3JcIiwgXCJ3ZWItY29tcG9uZW50XCJdLFxuICBtYWludGFpbmVyOiB7XG4gICAgbmFtZTogXCJBbmRyZWFzXCIsXG4gICAgd2Vic2l0ZTogXCJodHRwczovL2dpdGh1Yi5jb20vYW5keXBmXCIsXG4gIH0sXG4gIHNldHRpbmdzOiB7XG4gICAgdGhlbWU6IFwiZGVmYXVsdC1saWdodFwiLFxuICAgIGZlYXR1cmVzOiB7XG4gICAgICB1bmRvOiB0cnVlLFxuICAgICAgc2VhcmNoOiB0cnVlLFxuICAgICAgaW5kZW50R3VpZGVzOiB0cnVlLFxuICAgIH0sXG4gICAgbGltaXRzOiB7XG4gICAgICBtYXhEZXB0aDogOCxcbiAgICAgIG1heEl0ZW1zOiAxMDAwLFxuICAgIH0sXG4gIH0sXG4gIG11bHRpbGluZTogXCJGaXJzdCBsaW5lXFxuU2Vjb25kIGxpbmVcXG5UaGlyZCBsaW5lXCIsXG4gIGxvbmdUZXh0OlxuICAgIFwiQSBsb25nIHN0cmluZyBzaG93cyBob3cgdGhlIGlubGluZSBlZGl0b3Igd3JhcHMgaW5zdGVhZCBvZiBvdmVyZmxvd2luZyB0aGUgdHJlZS4gXCIgK1xuICAgIFwiRWRpdCBpdCwgcHJlc3MgU2hpZnQrRW50ZXIgZm9yIGEgbGluZSBicmVhaywgYW5kIHVzZSBUYWIgdG8gY29tbWl0IGFuZCBtb3ZlIG9uLlwiLFxuICBlbXB0eU9iamVjdDoge30sXG4gIGVtcHR5QXJyYXk6IFtdLFxuICByYXRpbzogMC43NSxcbn1cblxudHlwZSBCb29sZWFuT3B0aW9uS2V5ID0ge1xuICBbSyBpbiBrZXlvZiBKc29uRWRpdG9yT3B0aW9uc106IEpzb25FZGl0b3JPcHRpb25zW0tdIGV4dGVuZHMgYm9vbGVhbiA/IEsgOiBuZXZlclxufVtrZXlvZiBKc29uRWRpdG9yT3B0aW9uc11cblxudHlwZSBOdW1iZXJPcHRpb25LZXkgPSB7XG4gIFtLIGluIGtleW9mIEpzb25FZGl0b3JPcHRpb25zXTogSnNvbkVkaXRvck9wdGlvbnNbS10gZXh0ZW5kcyBudW1iZXIgPyBLIDogbmV2ZXJcbn1ba2V5b2YgSnNvbkVkaXRvck9wdGlvbnNdXG5cbmZ1bmN0aW9uIHF1ZXJ5PFQgZXh0ZW5kcyBFbGVtZW50PihzZWxlY3Rvcjogc3RyaW5nKTogVCB7XG4gIGNvbnN0IGVsZW1lbnQgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yPFQ+KHNlbGVjdG9yKVxuICBpZiAoIWVsZW1lbnQpIHRocm93IG5ldyBFcnJvcihgTWlzc2luZyBlbGVtZW50OiAke3NlbGVjdG9yfWApXG4gIHJldHVybiBlbGVtZW50XG59XG5cbmNvbnN0IGVkaXRvciA9IHF1ZXJ5PEpzb25FZGl0b3I+KFwiI2VkaXRvclwiKVxuY29uc3QgdGhlbWVTZWxlY3QgPSBxdWVyeTxIVE1MU2VsZWN0RWxlbWVudD4oXCIjdGhlbWVcIilcbmNvbnN0IGV4cGFuZGVkU2VsZWN0ID0gcXVlcnk8SFRNTFNlbGVjdEVsZW1lbnQ+KFwiI2V4cGFuZGVkXCIpXG5jb25zdCBvcHRpb25zRm9ybSA9IHF1ZXJ5PEhUTUxGb3JtRWxlbWVudD4oXCIjb3B0aW9ucy1mb3JtXCIpXG5jb25zdCBpY29uUmFkaW9zID0gQXJyYXkuZnJvbShkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxJbnB1dEVsZW1lbnQ+KCdpbnB1dFtuYW1lPVwiZXhwYW5kLWljb25cIl0nKSlcblxuY29uc3QgbW9kZUNoaXAgPSBxdWVyeTxIVE1MRWxlbWVudD4oXCIjbW9kZS1jaGlwXCIpXG5jb25zdCBkaXJ0eUNoaXAgPSBxdWVyeTxIVE1MRWxlbWVudD4oXCIjZGlydHktY2hpcFwiKVxuY29uc3QgZGlydHlMYWJlbCA9IHF1ZXJ5PEhUTUxFbGVtZW50PihcIiNkaXJ0eS1sYWJlbFwiKVxuY29uc3Qgc2VsZWN0aW9uU3RhdHVzID0gcXVlcnk8SFRNTEVsZW1lbnQ+KFwiI3NlbGVjdGlvbi1zdGF0dXNcIilcbmNvbnN0IGNoYW5nZVN0YXR1cyA9IHF1ZXJ5PEhUTUxFbGVtZW50PihcIiNjaGFuZ2Utc3RhdHVzXCIpXG5cbmNvbnN0IG1hcmtTYXZlZEJ1dHRvbiA9IHF1ZXJ5PEhUTUxCdXR0b25FbGVtZW50PihcIiNtYXJrLXNhdmVkXCIpXG5jb25zdCBkb3dubG9hZEJ1dHRvbiA9IHF1ZXJ5PEhUTUxCdXR0b25FbGVtZW50PihcIiNkb3dubG9hZFwiKVxuY29uc3QgcmVzZXREYXRhQnV0dG9uID0gcXVlcnk8SFRNTEJ1dHRvbkVsZW1lbnQ+KFwiI3Jlc2V0LWRhdGFcIilcbmNvbnN0IHJlc2V0T3B0aW9uc0J1dHRvbiA9IHF1ZXJ5PEhUTUxCdXR0b25FbGVtZW50PihcIiNyZXNldC1vcHRpb25zXCIpXG5cbmNvbnN0IG91dHB1dEpzb24gPSBxdWVyeTxIVE1MRWxlbWVudD4oXCIjb3V0cHV0LWpzb25cIilcbmNvbnN0IG91dHB1dEh0bWwgPSBxdWVyeTxIVE1MRWxlbWVudD4oXCIjb3V0cHV0LWh0bWxcIilcbmNvbnN0IHNvdXJjZSA9IHF1ZXJ5PEhUTUxUZXh0QXJlYUVsZW1lbnQ+KFwiI3NvdXJjZVwiKVxuY29uc3Qgc291cmNlRXJyb3IgPSBxdWVyeTxIVE1MRWxlbWVudD4oXCIjc291cmNlLWVycm9yXCIpXG5jb25zdCBjb3B5T3V0cHV0QnV0dG9uID0gcXVlcnk8SFRNTEJ1dHRvbkVsZW1lbnQ+KFwiI2NvcHktb3V0cHV0XCIpXG5cbmNvbnN0IHRhYnMgPSBBcnJheS5mcm9tKGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KFwiLnRhYlwiKSlcbmNvbnN0IHRhYkxpc3QgPSBxdWVyeTxIVE1MRWxlbWVudD4oXCIudGFic1wiKVxuXG5jb25zdCBwYW5lbHMgPSBuZXcgTWFwPHN0cmluZywgSFRNTEVsZW1lbnQ+KClcbmZvciAoY29uc3QgdGFiIG9mIHRhYnMpIHtcbiAgY29uc3QgcGFuZWxJZCA9IHRhYi5nZXRBdHRyaWJ1dGUoXCJhcmlhLWNvbnRyb2xzXCIpXG4gIGlmICghcGFuZWxJZCkgY29udGludWVcbiAgY29uc3QgcGFuZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChwYW5lbElkKVxuICBpZiAocGFuZWwpIHBhbmVscy5zZXQodGFiLmlkLCBwYW5lbClcbn1cblxuY29uc3QgcGFyYW1zID0gbmV3IFVSTFNlYXJjaFBhcmFtcyh3aW5kb3cubG9jYXRpb24uc2VhcmNoKVxuY29uc3QgcmVxdWVzdGVkVGhlbWUgPSBwYXJhbXMuZ2V0KFwidGhlbWVcIilcbmNvbnN0IGluaXRpYWxUaGVtZSA9IHJlcXVlc3RlZFRoZW1lICYmIGF2YWlsYWJsZVRoZW1lcy5pbmNsdWRlcyhyZXF1ZXN0ZWRUaGVtZSkgPyByZXF1ZXN0ZWRUaGVtZSA6IERFRkFVTFRfT1BUSU9OUy50aGVtZVxuY29uc3QgaW5pdGlhbE9wdGlvbnM6IEpzb25FZGl0b3JPcHRpb25zID0ge1xuICAuLi5ERUZBVUxUX09QVElPTlMsXG4gIHRoZW1lOiBpbml0aWFsVGhlbWUsXG4gIHJlYWRvbmx5OiBwYXJhbXMuZ2V0KFwicmVhZG9ubHlcIikgPT09IFwiMVwiLFxufVxuXG5sZXQgYXBwbHlpbmdPcHRpb25zID0gZmFsc2VcbmxldCBzb3VyY2VUaW1lcjogbnVtYmVyIHwgdW5kZWZpbmVkXG5sZXQgY29weVRpbWVyOiBudW1iZXIgfCB1bmRlZmluZWRcblxuZnVuY3Rpb24gc2V0T3B0aW9uPEsgZXh0ZW5kcyBrZXlvZiBKc29uRWRpdG9yT3B0aW9ucz4oa2V5OiBLLCB2YWx1ZTogSnNvbkVkaXRvck9wdGlvbnNbS10pOiB2b2lkIHtcbiAgOyhlZGl0b3IgYXMgdW5rbm93biBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilba2V5XSA9IHZhbHVlXG4gIGlmICghYXBwbHlpbmdPcHRpb25zKSB1cGRhdGVEZXJpdmVkVUkoKVxufVxuXG5mdW5jdGlvbiBhcHBseU9wdGlvbnMob3B0aW9uczogSnNvbkVkaXRvck9wdGlvbnMpOiB2b2lkIHtcbiAgYXBwbHlpbmdPcHRpb25zID0gdHJ1ZVxuICBmb3IgKGNvbnN0IFtrZXksIHZhbHVlXSBvZiBPYmplY3QuZW50cmllcyhvcHRpb25zKSkge1xuICAgIDsoZWRpdG9yIGFzIHVua25vd24gYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pW2tleV0gPSB2YWx1ZVxuICB9XG4gIGFwcGx5aW5nT3B0aW9ucyA9IGZhbHNlXG4gIHN5bmNPcHRpb25zVUkoKVxuICB1cGRhdGVEZXJpdmVkVUkoKVxufVxuXG5mdW5jdGlvbiBzeW5jT3B0aW9uc1VJKCk6IHZvaWQge1xuICBjb25zdCBvcHRpb25zID0gZWRpdG9yLm9wdGlvbnNcblxuICB0aGVtZVNlbGVjdC52YWx1ZSA9IHR5cGVvZiBvcHRpb25zLnRoZW1lID09PSBcInN0cmluZ1wiID8gb3B0aW9ucy50aGVtZSA6IFwiXCJcbiAgZXhwYW5kZWRTZWxlY3QudmFsdWUgPVxuICAgIG9wdGlvbnMuZXhwYW5kZWQgPT09IHRydWUgPyBcInRydWVcIiA6IG9wdGlvbnMuZXhwYW5kZWQgPT09IGZhbHNlID8gXCJmYWxzZVwiIDogU3RyaW5nKG9wdGlvbnMuZXhwYW5kZWQpXG5cbiAgZm9yIChjb25zdCBpbnB1dCBvZiBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxJbnB1dEVsZW1lbnQ+KFwiaW5wdXRbZGF0YS1udW1iZXItb3B0aW9uXVwiKSkge1xuICAgIGNvbnN0IGtleSA9IGlucHV0LmRhdGFzZXQubnVtYmVyT3B0aW9uIGFzIE51bWJlck9wdGlvbktleSB8IHVuZGVmaW5lZFxuICAgIGlmIChrZXkpIGlucHV0LnZhbHVlID0gU3RyaW5nKG9wdGlvbnNba2V5XSlcbiAgfVxuXG4gIGZvciAoY29uc3QgaW5wdXQgb2YgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MSW5wdXRFbGVtZW50PihcImlucHV0W2RhdGEtb3B0aW9uXVwiKSkge1xuICAgIGNvbnN0IGtleSA9IGlucHV0LmRhdGFzZXQub3B0aW9uIGFzIEJvb2xlYW5PcHRpb25LZXkgfCB1bmRlZmluZWRcbiAgICBpZiAoa2V5KSBpbnB1dC5jaGVja2VkID0gb3B0aW9uc1trZXldXG4gIH1cblxuICBmb3IgKGNvbnN0IHJhZGlvIG9mIGljb25SYWRpb3MpIHtcbiAgICByYWRpby5jaGVja2VkID0gcmFkaW8udmFsdWUgPT09IG9wdGlvbnMuZXhwYW5kSWNvblR5cGVcbiAgfVxuXG4gIHVwZGF0ZURpcnR5KClcbiAgdXBkYXRlTW9kZSgpXG59XG5cbmZ1bmN0aW9uIHVwZGF0ZURlcml2ZWRVSSgpOiB2b2lkIHtcbiAgdXBkYXRlTW9kZSgpXG4gIHVwZGF0ZURpcnR5KClcbiAgcmVuZGVySHRtbCgpXG59XG5cbmZ1bmN0aW9uIHVwZGF0ZURpcnR5KCk6IHZvaWQge1xuICBjb25zdCBkaXJ0eSA9IGVkaXRvci5pc0RpcnR5XG4gIGRpcnR5TGFiZWwudGV4dENvbnRlbnQgPSBkaXJ0eSA/IFwiVW5zYXZlZCBjaGFuZ2VzXCIgOiBcIlNhdmVkXCJcbiAgZGlydHlDaGlwLmNsYXNzTGlzdC50b2dnbGUoXCJjaGlwLWRpcnR5XCIsIGRpcnR5KVxuICBkaXJ0eUNoaXAuY2xhc3NMaXN0LnRvZ2dsZShcImNoaXAtc2F2ZWRcIiwgIWRpcnR5KVxuICBtYXJrU2F2ZWRCdXR0b24uZGlzYWJsZWQgPSAhZGlydHlcbn1cblxuZnVuY3Rpb24gdXBkYXRlTW9kZSgpOiB2b2lkIHtcbiAgY29uc3QgcmVhZG9ubHkgPSBlZGl0b3IucmVhZG9ubHlcbiAgbW9kZUNoaXAudGV4dENvbnRlbnQgPSByZWFkb25seSA/IFwiUmVhZCBvbmx5XCIgOiBcIkVkaXRhYmxlXCJcbiAgbW9kZUNoaXAuY2xhc3NMaXN0LnRvZ2dsZShcInJlYWRvbmx5XCIsIHJlYWRvbmx5KVxufVxuXG5mdW5jdGlvbiBlc2NhcGVBdHRyaWJ1dGUodmFsdWU6IHN0cmluZyk6IHN0cmluZyB7XG4gIHJldHVybiB2YWx1ZS5yZXBsYWNlKC8mL2csIFwiJmFtcDtcIikucmVwbGFjZSgvXCIvZywgXCImcXVvdDtcIikucmVwbGFjZSgvPC9nLCBcIiZsdDtcIikucmVwbGFjZSgvPi9nLCBcIiZndDtcIilcbn1cblxuZnVuY3Rpb24gZXNjYXBlQ29udGVudCh2YWx1ZTogc3RyaW5nKTogc3RyaW5nIHtcbiAgcmV0dXJuIHZhbHVlLnJlcGxhY2UoLyYvZywgXCImYW1wO1wiKS5yZXBsYWNlKC88L2csIFwiJmx0O1wiKS5yZXBsYWNlKC8+L2csIFwiJmd0O1wiKVxufVxuXG5mdW5jdGlvbiBhdHRyaWJ1dGVOYW1lKGtleTogc3RyaW5nKTogc3RyaW5nIHtcbiAgcmV0dXJuIGtleS5yZXBsYWNlKC8oW2EtejAtOV0pKFtBLVpdKS9nLCBcIiQxLSQyXCIpLnRvTG93ZXJDYXNlKClcbn1cblxuZnVuY3Rpb24gcmVuZGVySHRtbCgpOiB2b2lkIHtcbiAgY29uc3Qgb3B0aW9ucyA9IGVkaXRvci5vcHRpb25zXG4gIGNvbnN0IGF0dHJpYnV0ZXMgPSBPYmplY3QuZW50cmllcyhvcHRpb25zKVxuICAgIC5tYXAoKFtrZXksIHZhbHVlXSkgPT4ge1xuICAgICAgY29uc3Qgc2VyaWFsaXplZCA9IHR5cGVvZiB2YWx1ZSA9PT0gXCJvYmplY3RcIiAmJiB2YWx1ZSAhPT0gbnVsbCA/IEpTT04uc3RyaW5naWZ5KHZhbHVlKSA6IFN0cmluZyh2YWx1ZSlcbiAgICAgIHJldHVybiBgICAke2F0dHJpYnV0ZU5hbWUoa2V5KX09XCIke2VzY2FwZUF0dHJpYnV0ZShzZXJpYWxpemVkKX1cImBcbiAgICB9KVxuICAgIC5qb2luKFwiXFxuXCIpXG5cbiAgb3V0cHV0SHRtbC50ZXh0Q29udGVudCA9IGA8YW5keXBmLWpzb24tZWRpdG9yXFxuJHthdHRyaWJ1dGVzfVxcbj5cXG4ke2VzY2FwZUNvbnRlbnQoXG4gICAgZWRpdG9yLmdldERhdGFBc1RleHQoMilcbiAgKX1cXG48L2FuZHlwZi1qc29uLWVkaXRvcj5gXG59XG5cbmZ1bmN0aW9uIHJlbmRlckpzb24oKTogdm9pZCB7XG4gIG91dHB1dEpzb24udGV4dENvbnRlbnQgPSBlZGl0b3IuZ2V0RGF0YUFzVGV4dCgyKVxufVxuXG5mdW5jdGlvbiBzeW5jU291cmNlKGZvcmNlID0gZmFsc2UpOiB2b2lkIHtcbiAgaWYgKCFmb3JjZSAmJiAoZG9jdW1lbnQuYWN0aXZlRWxlbWVudCA9PT0gc291cmNlIHx8IHNvdXJjZUVycm9yLnRleHRDb250ZW50ICE9PSBcIlwiKSkgcmV0dXJuXG4gIHNvdXJjZS52YWx1ZSA9IGVkaXRvci5nZXREYXRhQXNUZXh0KDIpXG59XG5cbmZ1bmN0aW9uIHJlbmRlck91dHB1dHMoKTogdm9pZCB7XG4gIHJlbmRlckpzb24oKVxuICByZW5kZXJIdG1sKClcbiAgc3luY1NvdXJjZSgpXG59XG5cbmZ1bmN0aW9uIG5vcm1hbGl6ZVNvdXJjZVZhbHVlKHZhbHVlOiB1bmtub3duKTogSnNvblZhbHVlIHtcbiAgaWYgKHZhbHVlID09PSBudWxsKSByZXR1cm4gXCJudWxsXCJcbiAgaWYgKHR5cGVvZiB2YWx1ZSA9PT0gXCJzdHJpbmdcIikgcmV0dXJuIEpTT04uc3RyaW5naWZ5KHZhbHVlKVxuICByZXR1cm4gdmFsdWUgYXMgSnNvblZhbHVlXG59XG5cbmZ1bmN0aW9uIGFwcGx5U291cmNlKCk6IHZvaWQge1xuICBpZiAoc291cmNlVGltZXIgIT09IHVuZGVmaW5lZCkge1xuICAgIHdpbmRvdy5jbGVhclRpbWVvdXQoc291cmNlVGltZXIpXG4gICAgc291cmNlVGltZXIgPSB1bmRlZmluZWRcbiAgfVxuXG4gIGNvbnN0IHRleHQgPSBzb3VyY2UudmFsdWUudHJpbSgpXG4gIGlmICghdGV4dCkge1xuICAgIHNvdXJjZUVycm9yLnRleHRDb250ZW50ID0gXCJKU09OIHNvdXJjZSBpcyBlbXB0eS5cIlxuICAgIHJldHVyblxuICB9XG5cbiAgbGV0IHBhcnNlZDogdW5rbm93blxuICB0cnkge1xuICAgIHBhcnNlZCA9IEpTT04ucGFyc2UodGV4dClcbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICBzb3VyY2VFcnJvci50ZXh0Q29udGVudCA9IGBJbnZhbGlkIEpTT046ICR7KGVycm9yIGFzIEVycm9yKS5tZXNzYWdlfWBcbiAgICByZXR1cm5cbiAgfVxuXG4gIHRyeSB7XG4gICAgZWRpdG9yLmRhdGEgPSBub3JtYWxpemVTb3VyY2VWYWx1ZShwYXJzZWQpXG4gICAgZWRpdG9yLm1hcmtDbGVhbigpXG4gICAgc291cmNlRXJyb3IudGV4dENvbnRlbnQgPSBcIlwiXG4gICAgcmVuZGVySnNvbigpXG4gICAgcmVuZGVySHRtbCgpXG4gICAgdXBkYXRlRGlydHkoKVxuICAgIHVwZGF0ZU1vZGUoKVxuICAgIHNlbGVjdGlvblN0YXR1cy50ZXh0Q29udGVudCA9IFwiU2VsZWN0ZWQ6IG5vbmVcIlxuICAgIGNoYW5nZVN0YXR1cy50ZXh0Q29udGVudCA9IFwiTGFzdCBjaGFuZ2U6IHNvdXJjZSBsb2FkZWRcIlxuICB9IGNhdGNoIChlcnJvcikge1xuICAgIHNvdXJjZUVycm9yLnRleHRDb250ZW50ID0gYENhbm5vdCBsb2FkIEpTT046ICR7KGVycm9yIGFzIEVycm9yKS5tZXNzYWdlfWBcbiAgfVxufVxuXG5mdW5jdGlvbiBhY3RpdmF0ZVRhYih0YWI6IEhUTUxCdXR0b25FbGVtZW50LCBmb2N1cyA9IGZhbHNlKTogdm9pZCB7XG4gIGZvciAoY29uc3QgaXRlbSBvZiB0YWJzKSB7XG4gICAgY29uc3Qgc2VsZWN0ZWQgPSBpdGVtID09PSB0YWJcbiAgICBpdGVtLnNldEF0dHJpYnV0ZShcImFyaWEtc2VsZWN0ZWRcIiwgU3RyaW5nKHNlbGVjdGVkKSlcbiAgICBpdGVtLnRhYkluZGV4ID0gc2VsZWN0ZWQgPyAwIDogLTFcbiAgICBjb25zdCBwYW5lbCA9IHBhbmVscy5nZXQoaXRlbS5pZClcbiAgICBpZiAocGFuZWwpIHBhbmVsLmhpZGRlbiA9ICFzZWxlY3RlZFxuICB9XG4gIGlmIChmb2N1cykgdGFiLmZvY3VzKClcbn1cblxuYXN5bmMgZnVuY3Rpb24gY29weVRleHQodGV4dDogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuPiB7XG4gIHRyeSB7XG4gICAgaWYgKG5hdmlnYXRvci5jbGlwYm9hcmQ/LndyaXRlVGV4dCkge1xuICAgICAgYXdhaXQgbmF2aWdhdG9yLmNsaXBib2FyZC53cml0ZVRleHQodGV4dClcbiAgICAgIHJldHVybiB0cnVlXG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBGYWxsIHRocm91Z2ggdG8gdGhlIGxlZ2FjeSBwYXRoLlxuICB9XG5cbiAgdHJ5IHtcbiAgICBjb25zdCBhcmVhID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInRleHRhcmVhXCIpXG4gICAgYXJlYS52YWx1ZSA9IHRleHRcbiAgICBhcmVhLnN0eWxlLnBvc2l0aW9uID0gXCJmaXhlZFwiXG4gICAgYXJlYS5zdHlsZS5vcGFjaXR5ID0gXCIwXCJcbiAgICBkb2N1bWVudC5ib2R5LmFwcGVuZENoaWxkKGFyZWEpXG4gICAgYXJlYS5zZWxlY3QoKVxuICAgIGNvbnN0IGNvcGllZCA9IHR5cGVvZiBkb2N1bWVudC5leGVjQ29tbWFuZCA9PT0gXCJmdW5jdGlvblwiID8gZG9jdW1lbnQuZXhlY0NvbW1hbmQoXCJjb3B5XCIpIDogZmFsc2VcbiAgICBhcmVhLnJlbW92ZSgpXG4gICAgcmV0dXJuIGNvcGllZFxuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZmFsc2VcbiAgfVxufVxuXG5mdW5jdGlvbiByZXNldERhdGEoKTogdm9pZCB7XG4gIGVkaXRvci5kYXRhID0gU0FNUExFXG4gIGVkaXRvci5tYXJrQ2xlYW4oKVxuICBzb3VyY2VFcnJvci50ZXh0Q29udGVudCA9IFwiXCJcbiAgc3luY1NvdXJjZSh0cnVlKVxuICByZW5kZXJPdXRwdXRzKClcbiAgdXBkYXRlRGlydHkoKVxuICB1cGRhdGVNb2RlKClcbiAgc2VsZWN0aW9uU3RhdHVzLnRleHRDb250ZW50ID0gXCJTZWxlY3RlZDogbm9uZVwiXG4gIGNoYW5nZVN0YXR1cy50ZXh0Q29udGVudCA9IFwiTGFzdCBjaGFuZ2U6IGRhdGEgcmVzZXRcIlxufVxuXG4vLyBUaGVtZSBzZWxlY3RcbmZvciAoY29uc3QgdGhlbWUgb2YgYXZhaWxhYmxlVGhlbWVzKSB7XG4gIGNvbnN0IG9wdGlvbiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJvcHRpb25cIilcbiAgb3B0aW9uLnZhbHVlID0gdGhlbWVcbiAgb3B0aW9uLnRleHRDb250ZW50ID0gdGhlbWVcbiAgdGhlbWVTZWxlY3QuYXBwZW5kQ2hpbGQob3B0aW9uKVxufVxuXG50aGVtZVNlbGVjdC5hZGRFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsICgpID0+IHtcbiAgc2V0T3B0aW9uKFwidGhlbWVcIiwgdGhlbWVTZWxlY3QudmFsdWUpXG59KVxuXG4vLyBFeHBhbnNpb24gZGVwdGhcbmV4cGFuZGVkU2VsZWN0LmFkZEV2ZW50TGlzdGVuZXIoXCJjaGFuZ2VcIiwgKCkgPT4ge1xuICBjb25zdCB2YWx1ZSA9IGV4cGFuZGVkU2VsZWN0LnZhbHVlXG4gIHNldE9wdGlvbihcImV4cGFuZGVkXCIsIHZhbHVlID09PSBcInRydWVcIiA/IHRydWUgOiB2YWx1ZSA9PT0gXCJmYWxzZVwiID8gZmFsc2UgOiBOdW1iZXIodmFsdWUpKVxufSlcblxuLy8gRXhwYW5kIGljb25cbmZvciAoY29uc3QgcmFkaW8gb2YgaWNvblJhZGlvcykge1xuICByYWRpby5hZGRFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsICgpID0+IHtcbiAgICBpZiAocmFkaW8uY2hlY2tlZCkgc2V0T3B0aW9uKFwiZXhwYW5kSWNvblR5cGVcIiwgcmFkaW8udmFsdWUgYXMgRXhwYW5kSWNvblR5cGUpXG4gIH0pXG59XG5cbi8vIEJvb2xlYW4gb3B0aW9uIHN3aXRjaGVzXG5mb3IgKGNvbnN0IGlucHV0IG9mIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTElucHV0RWxlbWVudD4oXCJpbnB1dFtkYXRhLW9wdGlvbl1cIikpIHtcbiAgY29uc3Qga2V5ID0gaW5wdXQuZGF0YXNldC5vcHRpb24gYXMgQm9vbGVhbk9wdGlvbktleSB8IHVuZGVmaW5lZFxuICBpZiAoIWtleSkgY29udGludWVcbiAgaW5wdXQuYWRkRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCAoKSA9PiBzZXRPcHRpb24oa2V5LCBpbnB1dC5jaGVja2VkKSlcbn1cblxuLy8gTnVtZXJpYyBvcHRpb25zXG5mb3IgKGNvbnN0IGlucHV0IG9mIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTElucHV0RWxlbWVudD4oXCJpbnB1dFtkYXRhLW51bWJlci1vcHRpb25dXCIpKSB7XG4gIGNvbnN0IGtleSA9IGlucHV0LmRhdGFzZXQubnVtYmVyT3B0aW9uIGFzIE51bWJlck9wdGlvbktleSB8IHVuZGVmaW5lZFxuICBpZiAoIWtleSkgY29udGludWVcbiAgaW5wdXQuYWRkRXZlbnRMaXN0ZW5lcihcImlucHV0XCIsICgpID0+IHtcbiAgICBjb25zdCB2YWx1ZSA9IE51bWJlcihpbnB1dC52YWx1ZSlcbiAgICBjb25zdCBtaW5pbXVtID0gTnVtYmVyKGlucHV0Lm1pbiB8fCAwKVxuICAgIGlmICghTnVtYmVyLmlzRmluaXRlKHZhbHVlKSB8fCB2YWx1ZSA8IG1pbmltdW0pIHJldHVyblxuICAgIHNldE9wdGlvbihrZXksIHZhbHVlKVxuICB9KVxufVxuXG4vLyBQcmVzZXRzXG5jb25zdCBwcmVzZXRzOiBSZWNvcmQ8c3RyaW5nLCAoKSA9PiBKc29uRWRpdG9yT3B0aW9ucz4gPSB7XG4gIGRlZmF1bHQ6ICgpID0+ICh7IC4uLkRFRkFVTFRfT1BUSU9OUywgdGhlbWU6IFwiZGVmYXVsdC1saWdodFwiIH0pLFxuICByZXZpZXc6ICgpID0+ICh7XG4gICAgLi4uZWRpdG9yLm9wdGlvbnMsXG4gICAgcmVhZG9ubHk6IHRydWUsXG4gICAgc2hvd1Rvb2xiYXI6IHRydWUsXG4gICAgc2hvd0NvcHk6IHRydWUsXG4gICAgc2hvd0xpbms6IHRydWUsXG4gIH0pLFxuICBjb21wYWN0OiAoKSA9PiAoe1xuICAgIC4uLmVkaXRvci5vcHRpb25zLFxuICAgIGV4cGFuZGVkOiAxLFxuICAgIGluZGVudDogMSxcbiAgICBzaG93VG9vbGJhcjogZmFsc2UsXG4gICAgc2hvd0RhdGFUeXBlczogZmFsc2UsXG4gICAgc2hvd1NpemU6IGZhbHNlLFxuICAgIHNob3dMaW5lQnJlYWtzOiBmYWxzZSxcbiAgICBzaG93SW5kZW50R3VpZGVzOiBmYWxzZSxcbiAgfSksXG59XG5cbmZvciAoY29uc3QgYnV0dG9uIG9mIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KFwiW2RhdGEtcHJlc2V0XVwiKSkge1xuICBidXR0b24uYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsICgpID0+IHtcbiAgICBjb25zdCBwcmVzZXQgPSBwcmVzZXRzW2J1dHRvbi5kYXRhc2V0LnByZXNldCA/PyBcIlwiXVxuICAgIGlmIChwcmVzZXQpIGFwcGx5T3B0aW9ucyhwcmVzZXQoKSlcbiAgfSlcbn1cblxuLy8gT3B0aW9ucyBhY3Rpb25zXG5yZXNldE9wdGlvbnNCdXR0b24uYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsICgpID0+IHtcbiAgYXBwbHlPcHRpb25zKHsgLi4uREVGQVVMVF9PUFRJT05TLCB0aGVtZTogXCJkZWZhdWx0LWxpZ2h0XCIgfSlcbn0pXG5cbnJlc2V0RGF0YUJ1dHRvbi5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgcmVzZXREYXRhKVxuXG5tYXJrU2F2ZWRCdXR0b24uYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsICgpID0+IHtcbiAgZWRpdG9yLm1hcmtDbGVhbigpXG4gIHVwZGF0ZURpcnR5KClcbn0pXG5cbmRvd25sb2FkQnV0dG9uLmFkZEV2ZW50TGlzdGVuZXIoXCJjbGlja1wiLCAoKSA9PiB7XG4gIGVkaXRvci5kb3dubG9hZChcImpzb24tZWRpdG9yLWRlbW8uanNvblwiKVxufSlcblxub3B0aW9uc0Zvcm0uYWRkRXZlbnRMaXN0ZW5lcihcInN1Ym1pdFwiLCAoZXZlbnQpID0+IHtcbiAgZXZlbnQucHJldmVudERlZmF1bHQoKVxufSlcblxuLy8gVGFic1xuZm9yIChjb25zdCB0YWIgb2YgdGFicykge1xuICB0YWIuYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsICgpID0+IGFjdGl2YXRlVGFiKHRhYikpXG59XG5cbnRhYkxpc3QuYWRkRXZlbnRMaXN0ZW5lcihcImtleWRvd25cIiwgKGV2ZW50KSA9PiB7XG4gIGNvbnN0IHRhcmdldCA9IChldmVudC50YXJnZXQgYXMgRWxlbWVudCB8IG51bGwpPy5jbG9zZXN0PEhUTUxCdXR0b25FbGVtZW50PihcIi50YWJcIilcbiAgaWYgKCF0YXJnZXQpIHJldHVyblxuICBjb25zdCBpbmRleCA9IHRhYnMuaW5kZXhPZih0YXJnZXQpXG4gIGlmIChpbmRleCA8IDApIHJldHVyblxuXG4gIGxldCBuZXh0OiBudW1iZXJcbiAgaWYgKGV2ZW50LmtleSA9PT0gXCJBcnJvd1JpZ2h0XCIpIG5leHQgPSAoaW5kZXggKyAxKSAlIHRhYnMubGVuZ3RoXG4gIGVsc2UgaWYgKGV2ZW50LmtleSA9PT0gXCJBcnJvd0xlZnRcIikgbmV4dCA9IChpbmRleCAtIDEgKyB0YWJzLmxlbmd0aCkgJSB0YWJzLmxlbmd0aFxuICBlbHNlIGlmIChldmVudC5rZXkgPT09IFwiSG9tZVwiKSBuZXh0ID0gMFxuICBlbHNlIGlmIChldmVudC5rZXkgPT09IFwiRW5kXCIpIG5leHQgPSB0YWJzLmxlbmd0aCAtIDFcbiAgZWxzZSByZXR1cm5cblxuICBldmVudC5wcmV2ZW50RGVmYXVsdCgpXG4gIGFjdGl2YXRlVGFiKHRhYnNbbmV4dF0sIHRydWUpXG59KVxuXG4vLyBDb3B5IGFjdGl2ZSBvdXRwdXRcbmNvcHlPdXRwdXRCdXR0b24uYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIGFzeW5jICgpID0+IHtcbiAgY29uc3QgYWN0aXZlVGFiID0gdGFicy5maW5kKCh0YWIpID0+IHRhYi5nZXRBdHRyaWJ1dGUoXCJhcmlhLXNlbGVjdGVkXCIpID09PSBcInRydWVcIilcbiAgbGV0IHRleHQ6IHN0cmluZ1xuXG4gIGlmIChhY3RpdmVUYWI/LmlkID09PSBcInRhYi1zb3VyY2VcIikgdGV4dCA9IHNvdXJjZS52YWx1ZVxuICBlbHNlIGlmIChhY3RpdmVUYWI/LmlkID09PSBcInRhYi1odG1sXCIpIHRleHQgPSBvdXRwdXRIdG1sLnRleHRDb250ZW50ID8/IFwiXCJcbiAgZWxzZSB0ZXh0ID0gb3V0cHV0SnNvbi50ZXh0Q29udGVudCA/PyBcIlwiXG5cbiAgY29uc3QgY29waWVkID0gYXdhaXQgY29weVRleHQodGV4dClcbiAgY29weU91dHB1dEJ1dHRvbi50ZXh0Q29udGVudCA9IGNvcGllZCA/IFwiQ29waWVkXCIgOiBcIkNvcHkgZmFpbGVkXCJcbiAgd2luZG93LmNsZWFyVGltZW91dChjb3B5VGltZXIpXG4gIGNvcHlUaW1lciA9IHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICBjb3B5T3V0cHV0QnV0dG9uLnRleHRDb250ZW50ID0gXCJDb3B5XCJcbiAgfSwgMTIwMClcbn0pXG5cbi8vIFNvdXJjZSBlZGl0b3JcbnNvdXJjZS5hZGRFdmVudExpc3RlbmVyKFwiaW5wdXRcIiwgKCkgPT4ge1xuICBzb3VyY2VFcnJvci50ZXh0Q29udGVudCA9IFwiXCJcbiAgaWYgKHNvdXJjZVRpbWVyICE9PSB1bmRlZmluZWQpIHdpbmRvdy5jbGVhclRpbWVvdXQoc291cmNlVGltZXIpXG4gIHNvdXJjZVRpbWVyID0gd2luZG93LnNldFRpbWVvdXQoYXBwbHlTb3VyY2UsIDIyMClcbn0pXG5cbnNvdXJjZS5hZGRFdmVudExpc3RlbmVyKFwiYmx1clwiLCAoKSA9PiB7XG4gIGlmIChzb3VyY2VUaW1lciAhPT0gdW5kZWZpbmVkKSBhcHBseVNvdXJjZSgpXG59KVxuXG5zb3VyY2UuYWRkRXZlbnRMaXN0ZW5lcihcImtleWRvd25cIiwgKGV2ZW50KSA9PiB7XG4gIGlmICgoZXZlbnQubWV0YUtleSB8fCBldmVudC5jdHJsS2V5KSAmJiBldmVudC5rZXkgPT09IFwiRW50ZXJcIikge1xuICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KClcbiAgICBhcHBseVNvdXJjZSgpXG4gIH1cbn0pXG5cbi8vIEVkaXRvciBldmVudHNcbmVkaXRvci5hZGRFdmVudExpc3RlbmVyKFwianNvbi1jaGFuZ2VcIiwgKGV2ZW50KSA9PiB7XG4gIGNvbnN0IGRldGFpbCA9IChldmVudCBhcyBDdXN0b21FdmVudDx7IG9wZXJhdGlvbjogc3RyaW5nOyBwb2ludGVyOiBzdHJpbmcgfT4pLmRldGFpbFxuICBjaGFuZ2VTdGF0dXMudGV4dENvbnRlbnQgPSBgTGFzdCBjaGFuZ2U6ICR7ZGV0YWlsLm9wZXJhdGlvbn0gJHtkZXRhaWwucG9pbnRlciB8fCBcIi9cIn1gXG4gIHNvdXJjZUVycm9yLnRleHRDb250ZW50ID0gXCJcIlxuICByZW5kZXJPdXRwdXRzKClcbiAgdXBkYXRlRGlydHkoKVxufSlcblxuZWRpdG9yLmFkZEV2ZW50TGlzdGVuZXIoXCJqc29uLWRpcnR5XCIsICgpID0+IHtcbiAgdXBkYXRlRGlydHkoKVxufSlcblxuZWRpdG9yLmFkZEV2ZW50TGlzdGVuZXIoXCJqc29uLXNlbGVjdGlvblwiLCAoZXZlbnQpID0+IHtcbiAgY29uc3QgZGV0YWlsID0gKGV2ZW50IGFzIEN1c3RvbUV2ZW50PHsgcG9pbnRlcjogc3RyaW5nIHwgbnVsbCB9PikuZGV0YWlsXG4gIHNlbGVjdGlvblN0YXR1cy50ZXh0Q29udGVudCA9IGBTZWxlY3RlZDogJHtkZXRhaWwucG9pbnRlciA/PyBcIm5vbmVcIn1gXG59KVxuXG4vLyBJbml0aWFsIHN0YXRlXG5hcHBseU9wdGlvbnMoaW5pdGlhbE9wdGlvbnMpXG5lZGl0b3IuZGF0YSA9IFNBTVBMRVxuZWRpdG9yLm1hcmtDbGVhbigpXG5zeW5jU291cmNlKHRydWUpXG5yZW5kZXJPdXRwdXRzKClcbnVwZGF0ZURpcnR5KClcbnVwZGF0ZU1vZGUoKVxuc2VsZWN0aW9uU3RhdHVzLnRleHRDb250ZW50ID0gXCJTZWxlY3RlZDogbm9uZVwiXG5jaGFuZ2VTdGF0dXMudGV4dENvbnRlbnQgPSBcIkxhc3QgY2hhbmdlOiBpbml0aWFsIGRhdGFcIlxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTs7O0FDZU8sTUFBTSxVQUFOLE1BQWM7QUFBQSxJQUNuQixRQUF3QixDQUFDO0FBQUEsSUFDekIsUUFBd0IsQ0FBQztBQUFBLElBQ3pCO0FBQUEsSUFDQSxXQUFXO0FBQUEsSUFDWCxRQUFRO0FBQUEsSUFFUixZQUFZLFFBQVEsS0FBSztBQUN2QixXQUFLLFNBQVMsS0FBSyxJQUFJLEdBQUcsS0FBSyxNQUFNLEtBQUssQ0FBQztBQUFBLElBQzdDO0FBQUEsSUFFQSxJQUFJLFVBQW1CO0FBQ3JCLGFBQU8sS0FBSyxNQUFNLFNBQVM7QUFBQSxJQUM3QjtBQUFBLElBRUEsSUFBSSxVQUFtQjtBQUNyQixhQUFPLEtBQUssTUFBTSxTQUFTO0FBQUEsSUFDN0I7QUFBQSxJQUVBLElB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QUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxJQUNBLE9BQU87QUFBQSxNQUNMO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsSUFDRjtBQUFBLElBQ0EsUUFBUTtBQUFBLE1BQ047QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxJQUNGO0FBQUEsSUFDQSxlQUFlO0FBQUEsTUFDYjtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxJQUNBLFFBQVE7QUFBQSxNQUNOO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsSUFDRjtBQUFBLElBQ0EsUUFBUTtBQUFBLE1BQ047QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxJQUNGO0FBQUEsSUFDQSxZQUFZO0FBQUEsTUFDVjtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxJQUNBLG1CQUFtQjtBQUFBLE1BQ2pCO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsSUFDRjtBQUFBLElBQ0EsWUFBWTtBQUFBLE1BQ1Y7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxJQUNGO0FBQUEsSUFDQSxPQUFPO0FBQUEsTUFDTDtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxJQUNBLFFBQVE7QUFBQSxNQUNOO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsSUFDRjtBQUFBLElBQ0EsZ0JBQWdCO0FBQUEsTUFDZDtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxJQUNBLGlCQUFpQjtBQUFBLE1BQ2Y7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxJQUNGO0FBQUEsSUFDQSxZQUFZO0FBQUEsTUFDVjtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxJQUNBLFNBQVM7QUFBQSxNQUNQO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsSUFDRjtBQUFBLElBQ0EsV0FBVztBQUFBLE1BQ1Q7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxJQUNGO0FBQUEsSUFDQSxTQUFTO0FBQUEsTUFDUDtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxJQUNBLFdBQVc7QUFBQSxNQUNUO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsSUFDRjtBQUFBLElBQ0EsZ0JBQWdCO0FBQUEsTUFDZDtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxJQUNBLGlCQUFpQjtBQUFBLE1BQ2Y7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxJQUNGO0FBQUEsSUFDQSxTQUFTO0FBQUEsTUFDUDtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxJQUNBLFVBQVU7QUFBQSxNQUNSO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsSUFDRjtBQUFBLElBQ0EsUUFBUTtBQUFBLE1BQ047QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxJQUNGO0FBQUEsSUFDQSxNQUFNO0FBQUEsTUFDSjtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxJQUNBLGNBQWM7QUFBQSxNQUNaO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsSUFDRjtBQUFBLElBQ0EsUUFBUTtBQUFBLE1BQ047QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxJQUNGO0FBQUEsSUFDQSxlQUFlO0FBQUEsTUFDYjtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxJQUNBLGdCQUFnQjtBQUFBLE1BQ2Q7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxJQUNGO0FBQUEsSUFDQSxrQkFBa0I7QUFBQSxNQUNoQjtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxJQUNBLG1CQUFtQjtBQUFBLE1BQ2pCO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsSUFDRjtBQUFBLElBQ0EsYUFBYTtBQUFBLE1BQ1g7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxJQUNGO0FBQUEsSUFDQSxxQkFBcUI7QUFBQSxNQUNuQjtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxJQUNBLHNCQUFzQjtBQUFBLE1BQ3BCO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsSUFDRjtBQUFBLElBQ0EsaUJBQWlCO0FBQUEsTUFDZjtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxJQUNBLGtCQUFrQjtBQUFBLE1BQ2hCO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsSUFDRjtBQUFBLElBQ0EsZ0JBQWdCO0FBQUEsTUFDZDtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxJQUNBLFFBQVE7QUFBQSxNQUNOO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsSUFDRjtBQUFBLElBQ0EsUUFBUTtBQUFBLE1BQ047QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxJQUNGO0FBQUEsSUFDQSxXQUFXO0FBQUEsTUFDVDtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxJQUNBLGdCQUFnQjtBQUFBLE1BQ2Q7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxJQUNGO0FBQUEsSUFDQSxXQUFXO0FBQUEsTUFDVDtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxJQUNBLFlBQVk7QUFBQSxNQUNWO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsSUFDRjtBQUFBLElBQ0EsS0FBSztBQUFBLE1BQ0g7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxJQUNGO0FBQUEsSUFDQSxTQUFTO0FBQUEsTUFDUDtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxJQUNBLFdBQVc7QUFBQSxNQUNUO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsSUFDRjtBQUFBLElBQ0EsV0FBVztBQUFBLE1BQ1Q7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxJQUNGO0FBQUEsSUFDQSxTQUFTO0FBQUEsTUFDUDtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxJQUNBLG9CQUFvQjtBQUFBLE1BQ2xCO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsSUFDRjtBQUFBLElBQ0EsVUFBVTtBQUFBLE1BQ1I7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxJQUNGO0FBQUEsSUFDQSxpQkFBaUI7QUFBQSxNQUNmO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsSUFDRjtBQUFBLElBQ0EsZ0JBQWdCO0FBQUEsTUFDZDtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxJQUNBLE9BQU87QUFBQSxNQUNMO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsSUFDRjtBQUFBLElBQ0EsU0FBUztBQUFBLE1BQ1A7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxJQUNGO0FBQUEsSUFDQSxNQUFNO0FBQUEsTUFDSjtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxJQUNBLE9BQU87QUFBQSxNQUNMO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsSUFDRjtBQUFBLElBQ0EsYUFBYTtBQUFBLE1BQ1g7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxJQUNGO0FBQUEsSUFDQSxTQUFTO0FBQUEsTUFDUDtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxJQUNBLG1CQUFtQjtBQUFBLE1BQ2pCO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsSUFDRjtBQUFBLElBQ0Esb0JBQW9CO0FBQUEsTUFDbEI7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxJQUNGO0FBQUEsSUFDQSxTQUFTO0FBQUEsTUFDUDtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxJQUNBLE1BQU07QUFBQSxNQUNKO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsSUFDRjtBQUFBLElBQ0EsS0FBSztBQUFBLE1BQ0g7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxJQUNGO0FBQUEsSUFDQSxZQUFZO0FBQUEsTUFDVjtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxJQUNBLE1BQU07QUFBQSxNQUNKO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsSUFDRjtBQUFBLElBQ0Esa0JBQWtCO0FBQUEsTUFDaEI7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxJQUNGO0FBQUEsSUFDQSxtQkFBbUI7QUFBQSxNQUNqQjtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxJQUNBLFdBQVc7QUFBQSxNQUNUO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsSUFDRjtBQUFBLElBQ0Esb0JBQW9CO0FBQUEsTUFDbEI7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxJQUNGO0FBQUEsSUFDQSxxQkFBcUI7QUFBQSxNQUNuQjtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxJQUNBLGtCQUFrQjtBQUFBLE1BQ2hCO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsSUFDRjtBQUFBLElBQ0EsVUFBVTtBQUFBLE1BQ1I7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxJQUNGO0FBQUEsSUFDQSxNQUFNO0FBQUEsTUFDSjtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxJQUNBLFVBQVU7QUFBQSxNQUNSO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsSUFDRjtBQUFBLElBQ0EsVUFBVTtBQUFBLE1BQ1I7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxJQUNGO0FBQUEsSUFDQSxTQUFTO0FBQUEsTUFDUDtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRU8sTUFBTSxrQkFBa0IsT0FBTyxLQUFLLE1BQU07QUFFakQsTUFBTSx1QkFBdUI7QUFFN0IsTUFBTSxtQkFBbUIsQ0FBQyxVQUFvQztBQUM1RCxRQUFJLE9BQU8sVUFBVSxZQUFZLE1BQU0sS0FBSyxNQUFNLEdBQUksUUFBTztBQUU3RCxRQUFJLFVBQVUsS0FBSyxLQUFLLEVBQUcsUUFBTztBQUNsQyxRQUFJLHFCQUFxQixLQUFLLEtBQUssRUFBRyxRQUFPO0FBQzdDLFFBQUksT0FBTyxRQUFRLGVBQWUsT0FBTyxJQUFJLGFBQWEsWUFBWTtBQUNwRSxhQUFPLElBQUksU0FBUyxTQUFTLEtBQUs7QUFBQSxJQUNwQztBQUNBLFdBQU87QUFBQSxFQUNUO0FBRUEsTUFBTSxlQUFlLENBQUMsaUJBQTBFO0FBQzlGLFFBQUksT0FBTyxpQkFBaUIsVUFBVTtBQUNwQyxVQUFJLENBQUMsT0FBTyxVQUFVLGVBQWUsS0FBSyxRQUFRLFlBQVksR0FBRztBQUMvRCxjQUFNLElBQUksTUFBTSxHQUFHLFlBQVksWUFBWTtBQUFBLE1BQzdDO0FBQ0EsYUFBTyxPQUFPLFlBQVksRUFBRSxPQUErQixDQUFDLEtBQUssT0FBTyxVQUFVO0FBQ2hGLFlBQUksUUFBUSxNQUFNLFNBQVMsRUFBRSxFQUFFLFlBQVksQ0FBQyxFQUFFLElBQUk7QUFDbEQsZUFBTztBQUFBLE1BQ1QsR0FBRyxDQUFDLENBQUM7QUFBQSxJQUNQO0FBQ0EsV0FBTztBQUFBLEVBQ1Q7QUFFQSxNQUFNLFlBQVk7QUFFbEIsTUFBTSxnQkFBZ0IsQ0FBQyxVQUFtRDtBQUN4RSxVQUFNLFFBQVEsVUFBVSxLQUFLLE1BQU0sS0FBSyxDQUFDO0FBQ3pDLFFBQUksQ0FBQyxNQUFPLFFBQU87QUFDbkIsUUFBSSxPQUFPLE1BQU0sQ0FBQztBQUNsQixRQUFJLEtBQUssV0FBVyxHQUFHO0FBQ3JCLGFBQU8sS0FDSixNQUFNLEVBQUUsRUFDUixJQUFJLENBQUMsY0FBYyxZQUFZLFNBQVMsRUFDeEMsS0FBSyxFQUFFO0FBQUEsSUFDWjtBQUNBLFdBQU87QUFBQSxNQUNMLE9BQU8sU0FBUyxLQUFLLE1BQU0sR0FBRyxDQUFDLEdBQUcsRUFBRSxJQUFJO0FBQUEsTUFDeEMsT0FBTyxTQUFTLEtBQUssTUFBTSxHQUFHLENBQUMsR0FBRyxFQUFFLElBQUk7QUFBQSxNQUN4QyxPQUFPLFNBQVMsS0FBSyxNQUFNLEdBQUcsQ0FBQyxHQUFHLEVBQUUsSUFBSTtBQUFBLElBQzFDO0FBQUEsRUFDRjtBQUVBLE1BQU0sb0JBQW9CLENBQUMsQ0FBQyxLQUFLLE9BQU8sSUFBSSxNQUF3QztBQUNsRixVQUFNLFNBQVMsQ0FBQyxZQUNkLFdBQVcsVUFBVSxVQUFVLFVBQVUsVUFBVSxTQUFTLFVBQVU7QUFDeEUsV0FBTyxTQUFTLE9BQU8sR0FBRyxJQUFJLFNBQVMsT0FBTyxLQUFLLElBQUksU0FBUyxPQUFPLElBQUk7QUFBQSxFQUM3RTtBQUVBLE1BQU0sZ0JBQWdCLENBQUMsT0FBaUMsV0FBNkM7QUFDbkcsVUFBTSxpQkFBaUIsa0JBQWtCLEtBQUs7QUFDOUMsVUFBTSxrQkFBa0Isa0JBQWtCLE1BQU07QUFDaEQsWUFBUSxLQUFLLElBQUksZ0JBQWdCLGVBQWUsSUFBSSxTQUFTLEtBQUssSUFBSSxnQkFBZ0IsZUFBZSxJQUFJO0FBQUEsRUFDM0c7QUFPTyxNQUFNLHVCQUF1QixDQUFDLGlCQUEwRDtBQUM3RixRQUFJO0FBQ0osUUFBSTtBQUNGLGNBQVEsYUFBYSxZQUFZO0FBQUEsSUFDbkMsUUFBUTtBQUNOLGFBQU87QUFBQSxJQUNUO0FBRUEsVUFBTSxhQUFhLE1BQU0sU0FBUyxjQUFjLE1BQU0sTUFBTSxJQUFJO0FBQ2hFLFFBQUksQ0FBQyxXQUFZLFFBQU87QUFFeEIsUUFBSSxPQUFPO0FBQ1gsUUFBSSxlQUFlO0FBQ25CLGVBQVcsT0FBTyxDQUFDLFVBQVUsVUFBVSxRQUFRLEdBQUc7QUFDaEQsWUFBTSxRQUFRLE1BQU0sR0FBRztBQUN2QixVQUFJLE9BQU8sVUFBVSxTQUFVO0FBQy9CLFlBQU0sUUFBUSxjQUFjLEtBQUs7QUFDakMsVUFBSSxDQUFDLE1BQU87QUFDWixZQUFNLFdBQVcsY0FBYyxPQUFPLFVBQVU7QUFDaEQsVUFBSSxXQUFXLGNBQWM7QUFDM0IsdUJBQWU7QUFDZixlQUFPO0FBQUEsTUFDVDtBQUFBLElBQ0Y7QUFDQSxXQUFPO0FBQUEsRUFDVDtBQUVPLE1BQU0sY0FBYyxDQUFDLGlCQUEwRDtBQUNwRixVQUFNLFFBQVEsYUFBYSxZQUFZO0FBQ3ZDLFVBQU0sVUFBVSxPQUFPLFFBQVEsS0FBSztBQUNwQyxVQUFNLG9CQUFvQixRQUFRLElBQUksQ0FBQyxDQUFDLEtBQUssS0FBSyxNQUFNO0FBQ3RELFlBQU0sUUFBUSxxQkFBcUIsS0FBSyxHQUFHO0FBQzNDLFVBQUksQ0FBQyxPQUFPO0FBQ1YsY0FBTSxJQUFJLE1BQU0sMkJBQTJCLEdBQUcsRUFBRTtBQUFBLE1BQ2xEO0FBQ0EsVUFBSSxDQUFDLGlCQUFpQixLQUFLLEdBQUc7QUFDNUIsY0FBTSxJQUFJLE1BQU0sMkJBQTJCLEdBQUcsRUFBRTtBQUFBLE1BQ2xEO0FBQ0EsYUFBTyxDQUFDLFFBQVEsTUFBTSxDQUFDLEVBQUUsWUFBWSxDQUFDLElBQUksS0FBSztBQUFBLElBQ2pELENBQUM7QUFFRCxXQUFPLFNBQVMsa0JBQWtCLElBQUksQ0FBQyxDQUFDLEtBQUssS0FBSyxNQUFNLEtBQUssR0FBRyxLQUFLLEtBQUssR0FBRyxFQUFFLEtBQUssRUFBRSxDQUFDO0FBQUEsRUFDekY7OztBQzcvQ08sV0FBUyxnQkFBZ0IsT0FBeUI7QUFDdkQsUUFBSSxPQUFPLFVBQVUsVUFBVyxRQUFPO0FBQ3ZDLFFBQUksVUFBVSxPQUFRLFFBQU87QUFDN0IsUUFBSSxVQUFVLFFBQVMsUUFBTztBQUM5QixVQUFNLElBQUksTUFBTSxxQkFBcUI7QUFBQSxFQUN2QztBQUVPLFdBQVMsZUFBZSxPQUF3QjtBQUNyRCxRQUFJLE9BQU8sVUFBVSxTQUFVLFFBQU87QUFDdEMsVUFBTSxJQUFJLE1BQU0sb0JBQW9CO0FBQUEsRUFDdEM7QUFFTyxXQUFTLHVCQUF1QixPQUF3QjtBQUM3RCxRQUFJLE9BQU8sVUFBVSxZQUFZLFNBQVMsS0FBSyxPQUFPLFNBQVMsS0FBSyxFQUFHLFFBQU87QUFDOUUsUUFBSSxPQUFPLFVBQVUsWUFBWSxNQUFNLEtBQUssTUFBTSxJQUFJO0FBQ3BELFlBQU0sU0FBUyxPQUFPLEtBQUs7QUFDM0IsVUFBSSxPQUFPLFNBQVMsTUFBTSxLQUFLLFVBQVUsRUFBRyxRQUFPO0FBQUEsSUFDckQ7QUFDQSxVQUFNLElBQUksTUFBTSw2QkFBNkI7QUFBQSxFQUMvQztBQUVPLFdBQVMsZ0NBQWdDLE9BQWtDO0FBQ2hGLFFBQUksT0FBTyxVQUFVLFVBQVcsUUFBTztBQUN2QyxRQUFJLE9BQU8sVUFBVSxZQUFZLFNBQVMsS0FBSyxPQUFPLFNBQVMsS0FBSyxFQUFHLFFBQU87QUFDOUUsUUFBSSxVQUFVLE9BQVEsUUFBTztBQUM3QixRQUFJLFVBQVUsUUFBUyxRQUFPO0FBQzlCLFFBQUksT0FBTyxVQUFVLFlBQVksTUFBTSxLQUFLLE1BQU0sSUFBSTtBQUNwRCxZQUFNLFNBQVMsT0FBTyxLQUFLO0FBQzNCLFVBQUksT0FBTyxTQUFTLE1BQU0sS0FBSyxVQUFVLEVBQUcsUUFBTztBQUFBLElBQ3JEO0FBQ0EsVUFBTSxJQUFJLE1BQU0sMENBQTBDO0FBQUEsRUFDNUQ7OztBQ0xBLE1BQU0sa0JBQXFDO0FBQUEsSUFDekMsUUFBUTtBQUFBLElBQ1IsVUFBVTtBQUFBLElBQ1YsT0FBTztBQUFBLElBQ1AsZUFBZTtBQUFBLElBQ2YsYUFBYTtBQUFBLElBQ2IsZ0JBQWdCO0FBQUEsSUFDaEIsVUFBVTtBQUFBLElBQ1YsVUFBVTtBQUFBLElBQ1YsVUFBVTtBQUFBLElBQ1YsZ0JBQWdCO0FBQUEsSUFDaEIsa0JBQWtCO0FBQUEsSUFDbEIsa0JBQWtCO0FBQUEsSUFDbEIsYUFBYTtBQUFBLElBQ2IsYUFBYTtBQUFBLElBQ2IsVUFBVTtBQUFBLElBQ1YsWUFBWTtBQUFBLElBQ1osY0FBYztBQUFBLElBQ2QsZ0JBQWdCO0FBQUEsRUFDbEI7QUFnQkEsTUFBTSxjQUFjLE9BQU8sbUJBQVcsV0FBVyxpQkFBUztBQUUxRCxNQUFNLG1DQUNKLE9BQU8sa0JBQWtCLGVBQ3pCLE9BQU8sY0FBYyxVQUFVLGdCQUFnQixjQUMvQyxPQUFPLGVBQWUsZUFDdEIsd0JBQXdCLFdBQVc7QUFFckMsTUFBTSxpQkFBaUIsbUNBQW1DLElBQUksY0FBYyxJQUFJO0FBQ2hGLE1BQUksZUFBZ0IsZ0JBQWUsWUFBWSxXQUFXO0FBRzFELE1BQU0sa0JBQ0osT0FBTyxnQkFBZ0IsY0FBZSxNQUFNO0FBQUEsRUFBQyxJQUFzQztBQUVyRixNQUFNLHNCQUFzQjtBQUFBLElBQzFCO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsRUFDRjtBQVFPLE1BQU0sYUFBTixjQUF5QixnQkFBZ0I7QUFBQSxJQUM5QyxXQUFXLHFCQUF3QztBQUNqRCxhQUFPO0FBQUEsSUFDVDtBQUFBLElBRUEsV0FBOEIsRUFBRSxHQUFHLGdCQUFnQjtBQUFBLElBQ25ELFlBQVksSUFBSSxhQUFhLElBQUk7QUFBQSxJQUNqQyxXQUFXLElBQUksUUFBUSxnQkFBZ0IsWUFBWTtBQUFBLElBQ25EO0FBQUEsSUFDQSxlQUFzQztBQUFBLElBQ3RDLGNBQWM7QUFBQSxJQUNkLFNBQVM7QUFBQSxJQUNULGNBQW9DO0FBQUEsSUFDcEMscUJBQThDO0FBQUEsSUFDOUMsZ0JBQWdCO0FBQUEsSUFDaEIsV0FBVztBQUFBLElBRVgsY0FBYztBQUNaLFlBQU07QUFFTixZQUFNLGFBQWEsS0FBSyxhQUFhLEVBQUUsTUFBTSxPQUFPLENBQUM7QUFFckQsVUFBSSxvQ0FBb0MsZ0JBQWdCO0FBQ3RELGFBQUssY0FBYyxJQUFJLGNBQWM7QUFDckMsbUJBQVcscUJBQXFCLENBQUMsZ0JBQWdCLEtBQUssV0FBVztBQUFBLE1BQ25FLE9BQU87QUFDTCxjQUFNLGFBQWEsU0FBUyxjQUFjLE9BQU87QUFDakQsbUJBQVcsY0FBYztBQUN6QixtQkFBVyxZQUFZLFVBQVU7QUFDakMsYUFBSyxxQkFBcUIsU0FBUyxjQUFjLE9BQU87QUFDeEQsbUJBQVcsWUFBWSxLQUFLLGtCQUFrQjtBQUFBLE1BQ2hEO0FBRUEsV0FBSyxZQUFZLGdCQUFnQixLQUFLO0FBRXRDLFlBQU0sWUFBK0I7QUFBQSxRQUNuQyxVQUFVLENBQUMsWUFBWSxLQUFLLGVBQWUsT0FBTztBQUFBLFFBQ2xELFVBQVUsTUFBTTtBQUFBLFFBQ2hCLGVBQWUsQ0FBQyxTQUFTLFVBQVUsS0FBSyxhQUFhLFNBQVMsS0FBSztBQUFBLFFBQ25FLGFBQWEsQ0FBQyxTQUFTLFlBQVksS0FBSyxXQUFXLFNBQVMsT0FBTztBQUFBLFFBQ25FLFNBQVMsQ0FBQyxTQUFTLEtBQUssT0FBTyxVQUFVLEtBQUssV0FBVyxTQUFTLEtBQUssT0FBTyxLQUFLO0FBQUEsUUFDbkYsWUFBWSxDQUFDLFlBQVksS0FBSyxVQUFVLE9BQU87QUFBQSxRQUMvQyxVQUFVLENBQUMsWUFBWSxLQUFLLGVBQWUsT0FBTztBQUFBLFFBQ2xELGFBQWEsQ0FBQyxZQUFZLEtBQUssV0FBVyxPQUFPO0FBQUEsUUFDakQsY0FBYyxDQUFDLFNBQVMsU0FBUyxLQUFLLFlBQVksU0FBUyxJQUFJO0FBQUEsUUFDL0QsUUFBUSxNQUFNLEtBQUssS0FBSztBQUFBLFFBQ3hCLFFBQVEsTUFBTSxLQUFLLEtBQUs7QUFBQSxRQUN4QixTQUFTLE1BQU0sS0FBSyxPQUFPO0FBQUEsUUFDM0IsZ0JBQWdCLENBQUMsV0FBVztBQUMxQixlQUFLLFNBQVM7QUFBQSxRQUNoQjtBQUFBLFFBQ0Esa0JBQWtCLENBQUMsYUFBYTtBQUM5QixlQUFLLFdBQVc7QUFBQSxRQUNsQjtBQUFBLFFBQ0EscUJBQXFCLENBQUMsU0FBUztBQUM3QixlQUFLLGdCQUFnQjtBQUNyQixlQUFLLFdBQVc7QUFBQSxRQUNsQjtBQUFBLE1BQ0Y7QUFFQSxXQUFLLFlBQVksSUFBSSxTQUFTLFlBQVksS0FBSyxVQUFVLFNBQVM7QUFDbEUsV0FBSyxVQUFVLGdCQUFnQixPQUFPLEtBQUs7QUFDM0MsV0FBSyxVQUFVLFFBQVEsUUFBVyxLQUFLO0FBQUEsSUFDekM7QUFBQTtBQUFBO0FBQUE7QUFBQSxJQU1BLHlCQUF5QixNQUFjLFdBQTBCLFVBQStCO0FBQzlGLFVBQUksU0FBUyxRQUFRO0FBQ25CLGFBQUssT0FBTztBQUNaO0FBQUEsTUFDRjtBQUVBLFVBQUksYUFBYSxNQUFNO0FBQ3JCLGFBQUssY0FBYyxJQUFJO0FBQ3ZCO0FBQUEsTUFDRjtBQUVBLFlBQU0sUUFBUSxhQUFhLE1BQU0sYUFBYSxPQUFPLFNBQVM7QUFFOUQsY0FBUSxNQUFNO0FBQUEsUUFDWixLQUFLO0FBQ0gsZUFBSyxTQUFTO0FBQ2Q7QUFBQSxRQUNGLEtBQUs7QUFDSCxlQUFLLFdBQVc7QUFDaEI7QUFBQSxRQUNGLEtBQUs7QUFDSCxlQUFLLFFBQVE7QUFDYjtBQUFBLFFBQ0YsS0FBSztBQUNILGVBQUssZ0JBQWdCO0FBQ3JCO0FBQUEsUUFDRixLQUFLO0FBQ0gsZUFBSyxjQUFjO0FBQ25CO0FBQUEsUUFDRixLQUFLO0FBQ0gsZUFBSyxpQkFBaUI7QUFDdEI7QUFBQSxRQUNGLEtBQUs7QUFDSCxlQUFLLFdBQVc7QUFDaEI7QUFBQSxRQUNGLEtBQUs7QUFDSCxlQUFLLFdBQVc7QUFDaEI7QUFBQSxRQUNGLEtBQUs7QUFDSCxlQUFLLFdBQVc7QUFDaEI7QUFBQSxRQUNGLEtBQUs7QUFDSCxlQUFLLGlCQUFpQjtBQUN0QjtBQUFBLFFBQ0YsS0FBSztBQUNILGVBQUssbUJBQW1CO0FBQ3hCO0FBQUEsUUFDRixLQUFLO0FBQ0gsZUFBSyxtQkFBbUI7QUFDeEI7QUFBQSxRQUNGLEtBQUs7QUFDSCxlQUFLLGNBQWM7QUFDbkI7QUFBQSxRQUNGLEtBQUs7QUFDSCxlQUFLLGNBQWM7QUFDbkI7QUFBQSxRQUNGLEtBQUs7QUFDSCxlQUFLLFdBQVc7QUFDaEI7QUFBQSxRQUNGLEtBQUs7QUFDSCxlQUFLLGFBQWE7QUFDbEI7QUFBQSxRQUNGLEtBQUs7QUFDSCxlQUFLLGVBQWU7QUFDcEI7QUFBQSxRQUNGLEtBQUs7QUFDSCxlQUFLLGlCQUFpQjtBQUN0QjtBQUFBLFFBQ0Y7QUFDRTtBQUFBLE1BQ0o7QUFBQSxJQUNGO0FBQUE7QUFBQTtBQUFBO0FBQUEsSUFNQSxJQUFJLFVBQTZCO0FBQy9CLGFBQU8sRUFBRSxHQUFHLEtBQUssU0FBUztBQUFBLElBQzVCO0FBQUEsSUFFQSxJQUFJLE9BQWtCO0FBQ3BCLGFBQU8sS0FBSyxVQUFVO0FBQUEsSUFDeEI7QUFBQSxJQUVBLElBQUksS0FBSyxPQUFnQjtBQUN2QixXQUFLLE1BQU0sT0FBTyxJQUFJO0FBQUEsSUFDeEI7QUFBQSxJQUVBLElBQUksT0FBTyxPQUFnQjtBQUN6QixVQUFJO0FBQ0YsY0FBTSxTQUFTLHVCQUF1QixLQUFLO0FBQzNDLFlBQUksS0FBSyxTQUFTLFdBQVcsT0FBUTtBQUNyQyxhQUFLLFNBQVMsU0FBUztBQUN2QixhQUFLLFVBQVUsV0FBVyxLQUFLLFFBQVE7QUFBQSxNQUN6QyxTQUFTLE9BQU87QUFDZCxhQUFLLE1BQU0sV0FBWSxNQUFnQixPQUFPLEVBQUU7QUFBQSxNQUNsRDtBQUFBLElBQ0Y7QUFBQSxJQUVBLElBQUksU0FBaUI7QUFDbkIsYUFBTyxLQUFLLFNBQVM7QUFBQSxJQUN2QjtBQUFBLElBRUEsSUFBSSxTQUFTLE9BQWdCO0FBQzNCLFVBQUk7QUFDRixjQUFNLFdBQVcsZ0NBQWdDLEtBQUs7QUFDdEQsWUFBSSxLQUFLLFNBQVMsYUFBYSxTQUFVO0FBQ3pDLGFBQUssU0FBUyxXQUFXO0FBQ3pCLGFBQUssVUFBVSxXQUFXLEtBQUssUUFBUTtBQUN2QyxhQUFLLFVBQVUsZUFBZTtBQUM5QixhQUFLLFVBQVUsT0FBTztBQUFBLE1BQ3hCLFNBQVMsT0FBTztBQUNkLGFBQUssTUFBTSxhQUFjLE1BQWdCLE9BQU8sRUFBRTtBQUFBLE1BQ3BEO0FBQUEsSUFDRjtBQUFBLElBRUEsSUFBSSxXQUE2QjtBQUMvQixhQUFPLEtBQUssU0FBUztBQUFBLElBQ3ZCO0FBQUEsSUFFQSxJQUFJLE1BQU0sT0FBaUM7QUFDekMsV0FBSyxZQUFZLEtBQUs7QUFBQSxJQUN4QjtBQUFBLElBRUEsSUFBSSxRQUFrQztBQUNwQyxhQUFPLEtBQUssU0FBUztBQUFBLElBQ3ZCO0FBQUEsSUFFQSxJQUFJLGVBQWUsT0FBZ0I7QUFDakMsVUFBSTtBQUNGLGNBQU0sV0FBVyxlQUFlLEtBQUs7QUFDckMsWUFBSSxDQUFDLENBQUMsU0FBUyxVQUFVLFFBQVEsRUFBRSxTQUFTLFFBQVEsR0FBRztBQUNyRCxnQkFBTSxJQUFJLE1BQU0sd0NBQXdDO0FBQUEsUUFDMUQ7QUFDQSxZQUFJLEtBQUssU0FBUyxtQkFBbUIsU0FBVTtBQUMvQyxhQUFLLFNBQVMsaUJBQWlCO0FBQy9CLGFBQUssVUFBVSxXQUFXLEtBQUssUUFBUTtBQUFBLE1BQ3pDLFNBQVMsT0FBTztBQUNkLGFBQUssTUFBTSxtQkFBb0IsTUFBZ0IsT0FBTyxFQUFFO0FBQUEsTUFDMUQ7QUFBQSxJQUNGO0FBQUEsSUFFQSxJQUFJLGlCQUFpQztBQUNuQyxhQUFPLEtBQUssU0FBUztBQUFBLElBQ3ZCO0FBQUEsSUFFQSxJQUFJLGFBQWEsT0FBZ0I7QUFDL0IsVUFBSTtBQUNGLGNBQU0sUUFBUSx1QkFBdUIsS0FBSztBQUMxQyxZQUFJLEtBQUssU0FBUyxpQkFBaUIsTUFBTztBQUMxQyxhQUFLLFNBQVMsZUFBZSxLQUFLLElBQUksR0FBRyxLQUFLLE1BQU0sS0FBSyxDQUFDO0FBQzFELGFBQUssU0FBUyxTQUFTLEtBQUssU0FBUyxZQUFZO0FBQ2pELGFBQUssa0JBQWtCO0FBQUEsTUFDekIsU0FBUyxPQUFPO0FBQ2QsYUFBSyxNQUFNLGlCQUFrQixNQUFnQixPQUFPLEVBQUU7QUFBQSxNQUN4RDtBQUFBLElBQ0Y7QUFBQSxJQUVBLElBQUksZUFBdUI7QUFDekIsYUFBTyxLQUFLLFNBQVM7QUFBQSxJQUN2QjtBQUFBLElBRUEsSUFBSSxlQUFlLE9BQWdCO0FBQ2pDLFVBQUk7QUFDRixjQUFNLE9BQU8sdUJBQXVCLEtBQUs7QUFDekMsWUFBSSxLQUFLLFNBQVMsbUJBQW1CLEtBQU07QUFDM0MsYUFBSyxTQUFTLGlCQUFpQixLQUFLLElBQUksR0FBRyxLQUFLLE1BQU0sSUFBSSxDQUFDO0FBQzNELGFBQUssVUFBVSxXQUFXLEtBQUssUUFBUTtBQUFBLE1BQ3pDLFNBQVMsT0FBTztBQUNkLGFBQUssTUFBTSxtQkFBb0IsTUFBZ0IsT0FBTyxFQUFFO0FBQUEsTUFDMUQ7QUFBQSxJQUNGO0FBQUEsSUFFQSxJQUFJLGlCQUF5QjtBQUMzQixhQUFPLEtBQUssU0FBUztBQUFBLElBQ3ZCO0FBQUEsSUFFQSxJQUFJLGNBQWMsT0FBZ0I7QUFDaEMsV0FBSyxrQkFBa0IsaUJBQWlCLEtBQUs7QUFBQSxJQUMvQztBQUFBLElBRUEsSUFBSSxnQkFBeUI7QUFDM0IsYUFBTyxLQUFLLFNBQVM7QUFBQSxJQUN2QjtBQUFBLElBRUEsSUFBSSxZQUFZLE9BQWdCO0FBQzlCLFdBQUssa0JBQWtCLGVBQWUsS0FBSztBQUFBLElBQzdDO0FBQUEsSUFFQSxJQUFJLGNBQXVCO0FBQ3pCLGFBQU8sS0FBSyxTQUFTO0FBQUEsSUFDdkI7QUFBQSxJQUVBLElBQUksU0FBUyxPQUFnQjtBQUMzQixXQUFLLGtCQUFrQixZQUFZLEtBQUs7QUFBQSxJQUMxQztBQUFBLElBRUEsSUFBSSxXQUFvQjtBQUN0QixhQUFPLEtBQUssU0FBUztBQUFBLElBQ3ZCO0FBQUEsSUFFQSxJQUFJLFNBQVMsT0FBZ0I7QUFDM0IsV0FBSyxrQkFBa0IsWUFBWSxLQUFLO0FBQUEsSUFDMUM7QUFBQSxJQUVBLElBQUksV0FBb0I7QUFDdEIsYUFBTyxLQUFLLFNBQVM7QUFBQSxJQUN2QjtBQUFBLElBRUEsSUFBSSxTQUFTLE9BQWdCO0FBQzNCLFdBQUssa0JBQWtCLFlBQVksS0FBSztBQUFBLElBQzFDO0FBQUEsSUFFQSxJQUFJLFdBQW9CO0FBQ3RCLGFBQU8sS0FBSyxTQUFTO0FBQUEsSUFDdkI7QUFBQSxJQUVBLElBQUksZUFBZSxPQUFnQjtBQUNqQyxXQUFLLGtCQUFrQixrQkFBa0IsS0FBSztBQUFBLElBQ2hEO0FBQUEsSUFFQSxJQUFJLGlCQUEwQjtBQUM1QixhQUFPLEtBQUssU0FBUztBQUFBLElBQ3ZCO0FBQUEsSUFFQSxJQUFJLGlCQUFpQixPQUFnQjtBQUNuQyxXQUFLLGtCQUFrQixvQkFBb0IsS0FBSztBQUFBLElBQ2xEO0FBQUEsSUFFQSxJQUFJLG1CQUE0QjtBQUM5QixhQUFPLEtBQUssU0FBUztBQUFBLElBQ3ZCO0FBQUEsSUFFQSxJQUFJLGlCQUFpQixPQUFnQjtBQUNuQyxXQUFLLGtCQUFrQixvQkFBb0IsS0FBSztBQUFBLElBQ2xEO0FBQUEsSUFFQSxJQUFJLG1CQUE0QjtBQUM5QixhQUFPLEtBQUssU0FBUztBQUFBLElBQ3ZCO0FBQUEsSUFFQSxJQUFJLFlBQVksT0FBZ0I7QUFDOUIsV0FBSyxrQkFBa0IsZUFBZSxPQUFPLElBQUk7QUFBQSxJQUNuRDtBQUFBLElBRUEsSUFBSSxjQUF1QjtBQUN6QixhQUFPLEtBQUssU0FBUztBQUFBLElBQ3ZCO0FBQUEsSUFFQSxJQUFJLFlBQVksT0FBZ0I7QUFDOUIsV0FBSyxrQkFBa0IsZUFBZSxLQUFLO0FBQUEsSUFDN0M7QUFBQSxJQUVBLElBQUksY0FBdUI7QUFDekIsYUFBTyxLQUFLLFNBQVM7QUFBQSxJQUN2QjtBQUFBLElBRUEsSUFBSSxTQUFTLE9BQWdCO0FBQzNCLFdBQUssa0JBQWtCLFlBQVksS0FBSztBQUFBLElBQzFDO0FBQUEsSUFFQSxJQUFJLFdBQW9CO0FBQ3RCLGFBQU8sS0FBSyxTQUFTO0FBQUEsSUFDdkI7QUFBQSxJQUVBLElBQUksV0FBVyxPQUFnQjtBQUM3QixXQUFLLGtCQUFrQixjQUFjLEtBQUs7QUFBQSxJQUM1QztBQUFBLElBRUEsSUFBSSxhQUFzQjtBQUN4QixhQUFPLEtBQUssU0FBUztBQUFBLElBQ3ZCO0FBQUE7QUFBQTtBQUFBO0FBQUEsSUFNQSxVQUFxQjtBQUNuQixhQUFPLEtBQUssVUFBVTtBQUFBLElBQ3hCO0FBQUEsSUFFQSxjQUFjLFNBQWlCLEtBQUssU0FBUyxRQUFnQjtBQUMzRCxZQUFNLFNBQVMsT0FBTyxTQUFTLE1BQU0sSUFBSSxLQUFLLElBQUksR0FBRyxLQUFLLE1BQU0sTUFBTSxDQUFDLElBQUksS0FBSyxTQUFTO0FBQ3pGLGFBQU8sS0FBSyxVQUFVLEtBQUssVUFBVSxNQUFNLE1BQU0sTUFBTSxLQUFLO0FBQUEsSUFDOUQ7QUFBQSxJQUVBLFNBQVMsV0FBVyxhQUFhLFNBQWlCLEtBQUssU0FBUyxRQUFjO0FBQzVFLFVBQ0UsT0FBTyxhQUFhLGVBQ3BCLE9BQU8sU0FBUyxlQUNoQixPQUFPLFFBQVEsZUFDZixPQUFPLElBQUksb0JBQW9CLFlBQy9CO0FBQ0EsYUFBSyxNQUFNLGdFQUFnRTtBQUMzRTtBQUFBLE1BQ0Y7QUFFQSxZQUFNLE9BQU8sSUFBSSxLQUFLLENBQUMsS0FBSyxjQUFjLE1BQU0sQ0FBQyxHQUFHLEVBQUUsTUFBTSxtQkFBbUIsQ0FBQztBQUNoRixZQUFNLE1BQU0sSUFBSSxnQkFBZ0IsSUFBSTtBQUNwQyxZQUFNLE9BQU8sU0FBUyxjQUFjLEdBQUc7QUFDdkMsV0FBSyxPQUFPO0FBQ1osV0FBSyxXQUFXO0FBQ2hCLFdBQUssTUFBTSxVQUFVO0FBQ3JCLGVBQVMsS0FBSyxZQUFZLElBQUk7QUFDOUIsV0FBSyxNQUFNO0FBQ1gsV0FBSyxPQUFPO0FBQ1osaUJBQVcsTUFBTSxJQUFJLGtCQUFrQixHQUFHLEdBQUcsQ0FBQztBQUFBLElBQ2hEO0FBQUEsSUFFQSxJQUFJLFVBQW1CO0FBQ3JCLGFBQU8sS0FBSztBQUFBLElBQ2Q7QUFBQSxJQUVBLFlBQWtCO0FBQ2hCLFdBQUssY0FBYyxLQUFLLFNBQVM7QUFDakMsV0FBSyxXQUFXO0FBQUEsSUFDbEI7QUFBQSxJQUVBLFFBQVEsT0FBc0I7QUFDNUIsV0FBSyxNQUFNLE9BQU8sSUFBSTtBQUFBLElBQ3hCO0FBQUEsSUFFQSxTQUFTLFNBQTRCO0FBQ25DLGFBQU8sS0FBSyxVQUFVLElBQUksT0FBTztBQUFBLElBQ25DO0FBQUEsSUFFQSxTQUFTLFNBQWlCLE9BQXdCO0FBQ2hELFVBQUksQ0FBQyxLQUFLLFFBQVEsS0FBSyxFQUFHO0FBQzFCLFVBQUk7QUFDRixhQUFLLGFBQWEsU0FBUyxlQUFlLEtBQUssQ0FBQztBQUFBLE1BQ2xELFNBQVMsT0FBTztBQUNkLGFBQUssTUFBTSxVQUFXLE1BQWdCLE9BQU8sRUFBRTtBQUFBLE1BQ2pEO0FBQUEsSUFDRjtBQUFBLElBRUEsT0FBTyxTQUFpQixPQUF3QjtBQUM5QyxVQUFJLENBQUMsS0FBSyxRQUFRLEtBQUssRUFBRztBQUMxQixVQUFJO0FBQ0YsY0FBTSxXQUFXLGVBQWUsS0FBSztBQUNyQyxjQUFNLFNBQVMsY0FBYyxPQUFPO0FBQ3BDLGNBQU0sWUFBWSxLQUFLLFVBQVUsT0FBTyxTQUFTLFFBQVE7QUFDekQsYUFBSyxRQUFRLFNBQVM7QUFDdEIsYUFBSyxVQUFVLFFBQVEsS0FBSyxVQUFVLElBQUk7QUFDMUMsYUFBSyxVQUFVLFdBQVcsTUFBTTtBQUNoQyxhQUFLLFVBQVUsU0FBUyxVQUFVLE9BQU87QUFDekMsYUFBSyxVQUFVLGFBQWEsVUFBVSxTQUFTLEVBQUUsTUFBTSxNQUFNLENBQUM7QUFDOUQsYUFBSyxZQUFZLFVBQVUsVUFBVSxTQUFTLFFBQVE7QUFBQSxNQUN4RCxTQUFTLE9BQU87QUFDZCxhQUFLLE1BQU0sV0FBWSxNQUFnQixPQUFPLEVBQUU7QUFBQSxNQUNsRDtBQUFBLElBQ0Y7QUFBQSxJQUVBLFlBQVksU0FBdUI7QUFDakMsV0FBSyxlQUFlLE9BQU87QUFBQSxJQUM3QjtBQUFBLElBRUEsVUFBVSxTQUFpQixTQUF1QjtBQUNoRCxXQUFLLFdBQVcsU0FBUyxPQUFPO0FBQUEsSUFDbEM7QUFBQSxJQUVBLE9BQWE7QUFDWCxVQUFJLENBQUMsS0FBSyxTQUFTLFdBQVk7QUFDL0IsWUFBTSxZQUFZLEtBQUssU0FBUyxLQUFLO0FBQ3JDLFVBQUksQ0FBQyxVQUFXO0FBQ2hCLFVBQUk7QUFDRixhQUFLLFVBQVUsT0FBTyxTQUFTO0FBQy9CLGFBQUssVUFBVSxRQUFRLEtBQUssVUFBVSxJQUFJO0FBQzFDLGFBQUssVUFBVSxPQUFPO0FBQ3RCLGFBQUssa0JBQWtCO0FBQ3ZCLGFBQUssV0FBVztBQUNoQixhQUFLLHFCQUFxQixXQUFXLE1BQU07QUFBQSxNQUM3QyxTQUFTLE9BQU87QUFDZCxhQUFLLE1BQU0sU0FBVSxNQUFnQixPQUFPLEVBQUU7QUFBQSxNQUNoRDtBQUFBLElBQ0Y7QUFBQSxJQUVBLE9BQWE7QUFDWCxVQUFJLENBQUMsS0FBSyxTQUFTLFdBQVk7QUFDL0IsWUFBTSxZQUFZLEtBQUssU0FBUyxLQUFLO0FBQ3JDLFVBQUksQ0FBQyxVQUFXO0FBQ2hCLFVBQUk7QUFDRixhQUFLLFVBQVUsTUFBTSxTQUFTO0FBQzlCLGFBQUssVUFBVSxRQUFRLEtBQUssVUFBVSxJQUFJO0FBQzFDLGFBQUssVUFBVSxPQUFPO0FBQ3RCLGFBQUssa0JBQWtCO0FBQ3ZCLGFBQUssV0FBVztBQUNoQixhQUFLLHFCQUFxQixXQUFXLE1BQU07QUFBQSxNQUM3QyxTQUFTLE9BQU87QUFDZCxhQUFLLE1BQU0sU0FBVSxNQUFnQixPQUFPLEVBQUU7QUFBQSxNQUNoRDtBQUFBLElBQ0Y7QUFBQSxJQUVBLFlBQWtCO0FBQ2hCLFdBQUssV0FBVztBQUFBLElBQ2xCO0FBQUEsSUFFQSxjQUFvQjtBQUNsQixXQUFLLFdBQVc7QUFBQSxJQUNsQjtBQUFBLElBRUEsU0FBUyxTQUF1QjtBQUM5QixVQUFJO0FBQ0YsYUFBSyxVQUFVLFNBQVMsT0FBTztBQUFBLE1BQ2pDLFNBQVMsT0FBTztBQUNkLGFBQUssTUFBTSxhQUFjLE1BQWdCLE9BQU8sRUFBRTtBQUFBLE1BQ3BEO0FBQUEsSUFDRjtBQUFBLElBRUEsT0FBTyxTQUF1QjtBQUM1QixVQUFJO0FBQ0YsYUFBSyxVQUFVLFNBQVMsT0FBTztBQUMvQixhQUFLLFVBQVUsYUFBYSxTQUFTLEVBQUUsT0FBTyxNQUFNLE1BQU0sS0FBSyxDQUFDO0FBQUEsTUFDbEUsU0FBUyxPQUFPO0FBQ2QsYUFBSyxNQUFNLFdBQVksTUFBZ0IsT0FBTyxFQUFFO0FBQUEsTUFDbEQ7QUFBQSxJQUNGO0FBQUEsSUFFQSxVQUFVLFNBQXVCO0FBQy9CLFVBQUk7QUFDRixhQUFLLFVBQVUsU0FBUyxPQUFPO0FBQy9CLGFBQUssVUFBVSxlQUFlLE9BQU87QUFBQSxNQUN2QyxTQUFTLE9BQU87QUFDZCxhQUFLLE1BQU0sY0FBZSxNQUFnQixPQUFPLEVBQUU7QUFBQSxNQUNyRDtBQUFBLElBQ0Y7QUFBQSxJQUVBLE9BQU8sTUFBb0I7QUFDekIsV0FBSyxVQUFVLE9BQU8sSUFBSTtBQUFBLElBQzVCO0FBQUEsSUFFQSxjQUFvQjtBQUNsQixXQUFLLFVBQVUsT0FBTyxFQUFFO0FBQUEsSUFDMUI7QUFBQTtBQUFBO0FBQUE7QUFBQSxJQU1BLG9CQUEwQjtBQUN4QixVQUFJLEtBQUssU0FBVTtBQUNuQixZQUFNLFVBQVUsS0FBSyxhQUFhLEtBQUssS0FBSztBQUM1QyxVQUFJLFNBQVM7QUFDWCxhQUFLLGNBQWM7QUFDbkIsYUFBSyxPQUFPO0FBQUEsTUFDZDtBQUFBLElBQ0Y7QUFBQSxJQUVBLHVCQUE2QjtBQUMzQixXQUFLLFVBQVUsUUFBUTtBQUFBLElBQ3pCO0FBQUE7QUFBQTtBQUFBO0FBQUEsSUFNQSxrQkFBa0IsTUFBeUIsT0FBZ0IsV0FBVyxPQUFhO0FBQ2pGLFVBQUk7QUFDRixjQUFNLFNBQVMsZ0JBQWdCLEtBQUs7QUFDcEMsWUFBSSxLQUFLLFNBQVMsSUFBSSxNQUFNLE9BQVE7QUFDcEMsYUFBSyxTQUFTLElBQUksSUFBSTtBQUN0QixhQUFLLFVBQVUsV0FBVyxLQUFLLFFBQVE7QUFDdkMsWUFBSSxTQUFVLE1BQUssVUFBVSxPQUFPO0FBQ3BDLGFBQUssa0JBQWtCO0FBQUEsTUFDekIsU0FBUyxPQUFPO0FBQ2QsYUFBSyxNQUFNLEdBQUcsSUFBSSxLQUFNLE1BQWdCLE9BQU8sRUFBRTtBQUFBLE1BQ25EO0FBQUEsSUFDRjtBQUFBLElBRUEsY0FBYyxXQUF5QjtBQUNyQyxjQUFRLFdBQVc7QUFBQSxRQUNqQixLQUFLO0FBQ0gsZUFBSyxTQUFTLGdCQUFnQjtBQUM5QjtBQUFBLFFBQ0YsS0FBSztBQUNILGVBQUssV0FBVyxnQkFBZ0I7QUFDaEM7QUFBQSxRQUNGLEtBQUs7QUFDSCxlQUFLLFFBQVEsZ0JBQWdCO0FBQzdCO0FBQUEsUUFDRixLQUFLO0FBQ0gsZUFBSyxnQkFBZ0IsZ0JBQWdCO0FBQ3JDO0FBQUEsUUFDRixLQUFLO0FBQ0gsZUFBSyxjQUFjLGdCQUFnQjtBQUNuQztBQUFBLFFBQ0YsS0FBSztBQUNILGVBQUssaUJBQWlCLGdCQUFnQjtBQUN0QztBQUFBLFFBQ0YsS0FBSztBQUNILGVBQUssV0FBVyxnQkFBZ0I7QUFDaEM7QUFBQSxRQUNGLEtBQUs7QUFDSCxlQUFLLFdBQVcsZ0JBQWdCO0FBQ2hDO0FBQUEsUUFDRixLQUFLO0FBQ0gsZUFBSyxXQUFXLGdCQUFnQjtBQUNoQztBQUFBLFFBQ0YsS0FBSztBQUNILGVBQUssaUJBQWlCLGdCQUFnQjtBQUN0QztBQUFBLFFBQ0YsS0FBSztBQUNILGVBQUssbUJBQW1CLGdCQUFnQjtBQUN4QztBQUFBLFFBQ0YsS0FBSztBQUNILGVBQUssbUJBQW1CLGdCQUFnQjtBQUN4QztBQUFBLFFBQ0YsS0FBSztBQUNILGVBQUssY0FBYyxnQkFBZ0I7QUFDbkM7QUFBQSxRQUNGLEtBQUs7QUFDSCxlQUFLLGNBQWMsZ0JBQWdCO0FBQ25DO0FBQUEsUUFDRixLQUFLO0FBQ0gsZUFBSyxXQUFXLGdCQUFnQjtBQUNoQztBQUFBLFFBQ0YsS0FBSztBQUNILGVBQUssYUFBYSxnQkFBZ0I7QUFDbEM7QUFBQSxRQUNGLEtBQUs7QUFDSCxlQUFLLGVBQWUsZ0JBQWdCO0FBQ3BDO0FBQUEsUUFDRixLQUFLO0FBQ0gsZUFBSyxpQkFBaUIsZ0JBQWdCO0FBQ3RDO0FBQUEsUUFDRjtBQUNFO0FBQUEsTUFDSjtBQUFBLElBQ0Y7QUFBQSxJQUVBLFlBQVksT0FBdUM7QUFDakQsVUFBSSxLQUFLLGlCQUFpQixLQUFLLFNBQVMsVUFBVSxNQUFPO0FBRXpELFVBQUk7QUFDRixZQUFJLFdBQXFDO0FBQ3pDLFlBQUksT0FBTyxVQUFVLFVBQVU7QUFFN0IsZ0JBQU0sVUFBVSxNQUFNLEtBQUs7QUFDM0IsY0FBSSxRQUFRLFdBQVcsR0FBRyxHQUFHO0FBQzNCLGtCQUFNLFNBQWtCLEtBQUssTUFBTSxPQUFPO0FBQzFDLGdCQUFJLFVBQVUsT0FBTyxXQUFXLFlBQVksQ0FBQyxNQUFNLFFBQVEsTUFBTSxHQUFHO0FBQ2xFLHlCQUFXO0FBQUEsWUFDYjtBQUFBLFVBQ0Y7QUFBQSxRQUNGO0FBRUEsY0FBTSxNQUFNLEdBQUcsWUFBWSxRQUFRLENBQUMsaUJBQWlCLHFCQUFxQixRQUFRLENBQUM7QUFDbkYsWUFBSSxLQUFLLGFBQWE7QUFDcEIsZUFBSyxZQUFZLFlBQVksR0FBRztBQUFBLFFBQ2xDLFdBQVcsS0FBSyxvQkFBb0I7QUFDbEMsZUFBSyxtQkFBbUIsY0FBYztBQUFBLFFBQ3hDO0FBQ0EsYUFBSyxTQUFTLFFBQVE7QUFDdEIsYUFBSyxnQkFBZ0I7QUFBQSxNQUN2QixTQUFTLE9BQU87QUFDZCxhQUFLLE1BQU0sVUFBVyxNQUFnQixPQUFPLEVBQUU7QUFBQSxNQUNqRDtBQUFBLElBQ0Y7QUFBQSxJQUVBLE1BQU0sT0FBZ0IsY0FBNkI7QUFDakQsVUFBSSxVQUFVLFFBQVEsVUFBVSxRQUFXO0FBQ3pDLGFBQUssWUFBWSxJQUFJLGFBQWEsSUFBSTtBQUN0QyxhQUFLLGVBQWU7QUFDcEIsYUFBSyxXQUFXO0FBQ2hCLFlBQUksYUFBYyxNQUFLLFNBQVMsTUFBTTtBQUN0QyxhQUFLLGNBQWMsS0FBSyxTQUFTO0FBQ2pDLGFBQUssVUFBVSxRQUFRLE1BQVM7QUFDaEMsYUFBSyxVQUFVLFFBQVEsUUFBVyxLQUFLLFNBQVMsZ0JBQWdCO0FBQ2hFLGFBQUssa0JBQWtCO0FBQ3ZCLGFBQUssV0FBVztBQUNoQjtBQUFBLE1BQ0Y7QUFFQSxVQUFJO0FBQ0osVUFBSTtBQUNGLGNBQU0sU0FBUyxLQUFLLFdBQVcsS0FBSztBQUNwQyx3QkFBZ0IsTUFBTTtBQUN0QixZQUFJLEtBQUssWUFBWSxLQUFLLFVBQVUsTUFBTSxNQUFNLEtBQUssVUFBVSxLQUFLLFVBQVUsSUFBSSxHQUFHO0FBQ25GO0FBQUEsUUFDRjtBQUNBLHdCQUFnQixPQUFPLFVBQVUsV0FBVyxTQUFTLGVBQWUsTUFBTTtBQUMxRSxhQUFLLGVBQWUsZUFBZSxhQUFhO0FBQUEsTUFDbEQsU0FBUyxPQUFPO0FBQ2QsYUFBSyxNQUFNLFNBQVUsTUFBZ0IsT0FBTyxFQUFFO0FBQzlDO0FBQUEsTUFDRjtBQUVBLFdBQUssWUFBWSxJQUFJLGFBQWEsYUFBYTtBQUMvQyxVQUFJLGFBQWMsTUFBSyxTQUFTLE1BQU07QUFDdEMsV0FBSyxjQUFjLEtBQUssU0FBUztBQUNqQyxXQUFLLFdBQVc7QUFDaEIsV0FBSyxVQUFVLFFBQVEsYUFBYTtBQUNwQyxXQUFLLFVBQVUsUUFBUSxlQUFlLEtBQUssU0FBUyxnQkFBZ0I7QUFDcEUsV0FBSyxrQkFBa0I7QUFDdkIsV0FBSyxXQUFXO0FBQUEsSUFDbEI7QUFBQSxJQUVBLFdBQVcsT0FBMkI7QUFDcEMsVUFBSSxVQUFVLFFBQVEsVUFBVSxPQUFXLFFBQU87QUFDbEQsVUFBSSxPQUFPLFVBQVUsVUFBVTtBQUM3QixjQUFNLFVBQVUsTUFBTSxLQUFLO0FBQzNCLFlBQUksWUFBWSxHQUFJLFFBQU87QUFDM0IsWUFBSTtBQUNGLGlCQUFPLEtBQUssTUFBTSxPQUFPO0FBQUEsUUFDM0IsUUFBUTtBQUNOLGlCQUFPO0FBQUEsUUFDVDtBQUFBLE1BQ0Y7QUFDQSxhQUFPO0FBQUEsSUFDVDtBQUFBLElBRUEsUUFBUSxPQUFvQztBQUMxQyxVQUFJO0FBQ0Ysd0JBQWdCLEtBQUs7QUFDckIsZUFBTztBQUFBLE1BQ1QsU0FBUyxPQUFPO0FBQ2QsYUFBSyxNQUFNLFVBQVcsTUFBZ0IsT0FBTyxFQUFFO0FBQy9DLGVBQU87QUFBQSxNQUNUO0FBQUEsSUFDRjtBQUFBLElBRUEsUUFBUSxXQUE0QjtBQUNsQyxXQUFLLFNBQVMsS0FBSyxTQUFTO0FBQzVCLFdBQUssa0JBQWtCO0FBQ3ZCLFdBQUssV0FBVztBQUFBLElBQ2xCO0FBQUEsSUFFQSxvQkFBMEI7QUFDeEIsWUFBTSxlQUFlLEtBQUssU0FBUyxjQUFjLENBQUMsS0FBSyxTQUFTO0FBQ2hFLFdBQUssVUFBVSxnQkFBZ0IsZ0JBQWdCLEtBQUssU0FBUyxTQUFTLGdCQUFnQixLQUFLLFNBQVMsT0FBTztBQUFBLElBQzdHO0FBQUEsSUFFQSxhQUFtQjtBQUNqQixZQUFNLFFBQVEsS0FBSyxTQUFTLGlCQUFpQixLQUFLO0FBQ2xELFVBQUksVUFBVSxLQUFLLE9BQVE7QUFDM0IsV0FBSyxTQUFTO0FBQ2QsV0FBSyxXQUFXLEtBQUs7QUFBQSxJQUN2QjtBQUFBLElBRUEsTUFBTSxTQUF1QjtBQUMzQixjQUFRLEtBQUssYUFBYSxLQUFLLEtBQUssS0FBSyxLQUFLLEVBQUUsTUFBTSxFQUFFLEtBQUssT0FBTyxFQUFFO0FBQUEsSUFDeEU7QUFBQTtBQUFBO0FBQUE7QUFBQSxJQU1BLGFBQWEsU0FBaUIsT0FBd0I7QUFDcEQsVUFBSTtBQUNGLGNBQU0sV0FBVyxLQUFLLFVBQVUsSUFBSSxPQUFPO0FBQzNDLFlBQUksT0FBTyxHQUFHLFVBQVUsS0FBSyxHQUFHO0FBQzlCLGVBQUssVUFBVSxhQUFhLFNBQVMsRUFBRSxNQUFNLE1BQU0sQ0FBQztBQUNwRDtBQUFBLFFBQ0Y7QUFDQSxjQUFNLFlBQVksS0FBSyxVQUFVLElBQUksU0FBUyxLQUFLO0FBQ25ELGFBQUssUUFBUSxTQUFTO0FBQ3RCLGFBQUssVUFBVSxRQUFRLEtBQUssVUFBVSxJQUFJO0FBQzFDLGFBQUssVUFBVSxjQUFjLE9BQU87QUFDcEMsYUFBSyxVQUFVLGFBQWEsU0FBUyxFQUFFLE1BQU0sTUFBTSxDQUFDO0FBQ3BELGFBQUssWUFBWSxVQUFVLFNBQVMsT0FBTyxVQUFVLFFBQVE7QUFBQSxNQUMvRCxTQUFTLE9BQU87QUFDZCxhQUFLLE1BQU0sV0FBWSxNQUFnQixPQUFPLEVBQUU7QUFBQSxNQUNsRDtBQUFBLElBQ0Y7QUFBQSxJQUVBLFdBQVcsU0FBaUIsU0FBdUI7QUFDakQsVUFBSSxZQUFZLElBQUk7QUFDbEIsYUFBSyxNQUFNLGlDQUFpQztBQUM1QztBQUFBLE1BQ0Y7QUFFQSxVQUFJO0FBQ0YsWUFBSSxZQUFZLE9BQU8sTUFBTSxRQUFTO0FBQ3RDLGNBQU0sU0FBUyxjQUFjLE9BQU87QUFDcEMsY0FBTSxRQUFRLEtBQUssVUFBVSxJQUFJLE9BQU87QUFDeEMsY0FBTSxZQUFZLEtBQUssVUFBVSxPQUFPLFNBQVMsT0FBTztBQUN4RCxhQUFLLFFBQVEsU0FBUztBQUN0QixhQUFLLFVBQVUsUUFBUSxLQUFLLFVBQVUsSUFBSTtBQUMxQyxhQUFLLFVBQVUsV0FBVyxNQUFNO0FBQ2hDLGNBQU0sY0FBYyxhQUFhLFFBQVEsT0FBTztBQUNoRCxhQUFLLFVBQVUsYUFBYSxhQUFhLEVBQUUsTUFBTSxNQUFNLENBQUM7QUFDeEQsYUFBSyxZQUFZLFVBQVUsYUFBYSxLQUFLO0FBQUEsTUFDL0MsU0FBUyxPQUFPO0FBQ2QsYUFBSyxNQUFNLFdBQVksTUFBZ0IsT0FBTyxFQUFFO0FBQUEsTUFDbEQ7QUFBQSxJQUNGO0FBQUEsSUFFQSxVQUFVLFNBQXVCO0FBQy9CLFVBQUk7QUFDRixjQUFNLFNBQVMsS0FBSyxVQUFVLElBQUksT0FBTztBQUN6QyxjQUFNLHFCQUFxQjtBQUMzQixjQUFNLFFBQW1CO0FBQ3pCLFlBQUk7QUFFSixZQUFJLE1BQU0sUUFBUSxNQUFNLEdBQUc7QUFDekIsZ0JBQU0sT0FBTyxPQUFPLE1BQU07QUFBQSxRQUM1QixXQUFXLGFBQWEsTUFBTSxHQUFHO0FBQy9CLGdCQUFNLFVBQVUsTUFBTTtBQUFBLFFBQ3hCLE9BQU87QUFDTCxlQUFLLE1BQU0sbURBQW1EO0FBQzlEO0FBQUEsUUFDRjtBQUVBLGNBQU0sYUFBYSxhQUFhLG9CQUFvQixHQUFHO0FBQ3ZELGNBQU0sWUFBWSxLQUFLLFVBQVUsT0FBTyxZQUFZLEtBQUs7QUFDekQsYUFBSyxRQUFRLFNBQVM7QUFDdEIsYUFBSyxVQUFVLFFBQVEsS0FBSyxVQUFVLElBQUk7QUFDMUMsYUFBSyxVQUFVLFdBQVcsa0JBQWtCO0FBQzVDLGFBQUssVUFBVSxTQUFTLFVBQVUsT0FBTztBQUN6QyxhQUFLLFVBQVUsYUFBYSxVQUFVLFNBQVMsRUFBRSxPQUFPLE1BQU0sTUFBTSxNQUFNLENBQUM7QUFDM0UsYUFBSyxZQUFZLFVBQVUsVUFBVSxTQUFTLEtBQUs7QUFFbkQsWUFBSSxNQUFNLFFBQVEsTUFBTSxHQUFHO0FBQ3pCLGVBQUssVUFBVSxlQUFlLFVBQVUsT0FBTztBQUFBLFFBQ2pELE9BQU87QUFDTCxlQUFLLFVBQVUsYUFBYSxVQUFVLE9BQU87QUFBQSxRQUMvQztBQUFBLE1BQ0YsU0FBUyxPQUFPO0FBQ2QsYUFBSyxNQUFNLFFBQVMsTUFBZ0IsT0FBTyxFQUFFO0FBQUEsTUFDL0M7QUFBQSxJQUNGO0FBQUEsSUFFQSxlQUFlLFNBQXVCO0FBQ3BDLFVBQUksWUFBWSxJQUFJO0FBQ2xCLGFBQUssTUFBTSwwQ0FBMEM7QUFDckQ7QUFBQSxNQUNGO0FBRUEsVUFBSTtBQUNGLGNBQU0sU0FBUyxjQUFjLE9BQU87QUFDcEMsY0FBTSxRQUFRLEtBQUssVUFBVSxJQUFJLE9BQU87QUFDeEMsY0FBTSxZQUFZLEtBQUssVUFBVSxPQUFPLE9BQU87QUFDL0MsYUFBSyxRQUFRLFNBQVM7QUFDdEIsYUFBSyxVQUFVLFFBQVEsS0FBSyxVQUFVLElBQUk7QUFDMUMsYUFBSyxVQUFVLFdBQVcsTUFBTTtBQUNoQyxhQUFLLFVBQVUsYUFBYSxRQUFRLEVBQUUsT0FBTyxNQUFNLE1BQU0sTUFBTSxDQUFDO0FBQ2hFLGFBQUssWUFBWSxVQUFVLFNBQVMsS0FBSztBQUFBLE1BQzNDLFNBQVMsT0FBTztBQUNkLGFBQUssTUFBTSxXQUFZLE1BQWdCLE9BQU8sRUFBRTtBQUFBLE1BQ2xEO0FBQUEsSUFDRjtBQUFBLElBRUEsV0FBVyxTQUF1QjtBQUNoQyxVQUFJLFlBQVksSUFBSTtBQUNsQixhQUFLLE1BQU0sZ0RBQWdEO0FBQzNEO0FBQUEsTUFDRjtBQUVBLFVBQUk7QUFDRixjQUFNLFFBQVEsZUFBZSxLQUFLLFVBQVUsSUFBSSxPQUFPLENBQUM7QUFDeEQsY0FBTSxTQUFTLGNBQWMsT0FBTztBQUNwQyxjQUFNLGNBQWMsS0FBSyxVQUFVLElBQUksTUFBTTtBQUM3QyxZQUFJO0FBRUosWUFBSSxNQUFNLFFBQVEsV0FBVyxHQUFHO0FBQzlCLG1CQUFTLGFBQWEsUUFBUSxPQUFPLFlBQVksT0FBTyxDQUFDLElBQUksQ0FBQztBQUFBLFFBQ2hFLFdBQVcsYUFBYSxXQUFXLEdBQUc7QUFDcEMsbUJBQVMsYUFBYSxRQUFRLFVBQVUsYUFBYSxHQUFHLFlBQVksT0FBTyxDQUFDLE1BQU0sQ0FBQztBQUFBLFFBQ3JGLE9BQU87QUFDTCxlQUFLLE1BQU0sK0JBQStCO0FBQzFDO0FBQUEsUUFDRjtBQUVBLGNBQU0sWUFBWSxLQUFLLFVBQVUsT0FBTyxRQUFRLEtBQUs7QUFDckQsYUFBSyxRQUFRLFNBQVM7QUFDdEIsYUFBSyxVQUFVLFFBQVEsS0FBSyxVQUFVLElBQUk7QUFDMUMsYUFBSyxVQUFVLFdBQVcsTUFBTTtBQUNoQyxhQUFLLFVBQVUsU0FBUyxVQUFVLE9BQU87QUFDekMsYUFBSyxVQUFVLGFBQWEsVUFBVSxTQUFTLEVBQUUsT0FBTyxNQUFNLE1BQU0sTUFBTSxDQUFDO0FBQzNFLGFBQUssWUFBWSxVQUFVLFVBQVUsU0FBUyxLQUFLO0FBQUEsTUFDckQsU0FBUyxPQUFPO0FBQ2QsYUFBSyxNQUFNLGNBQWUsTUFBZ0IsT0FBTyxFQUFFO0FBQUEsTUFDckQ7QUFBQSxJQUNGO0FBQUEsSUFFQSxZQUFZLFNBQWlCLE1BQXNCO0FBQ2pELFVBQUk7QUFDRixjQUFNLFdBQVcsS0FBSyxVQUFVLElBQUksT0FBTztBQUMzQyxZQUFJLFdBQVcsUUFBUSxNQUFNLEtBQU07QUFDbkMsY0FBTSxRQUFRLGFBQWEsVUFBVSxJQUFJO0FBQ3pDLGNBQU0sWUFBWSxLQUFLLFVBQVUsSUFBSSxTQUFTLEtBQUs7QUFDbkQsYUFBSyxRQUFRLFNBQVM7QUFDdEIsYUFBSyxVQUFVLFFBQVEsS0FBSyxVQUFVLElBQUk7QUFDMUMsYUFBSyxVQUFVLFdBQVcsT0FBTztBQUNqQyxhQUFLLFVBQVUsYUFBYSxTQUFTLEVBQUUsTUFBTSxNQUFNLENBQUM7QUFDcEQsYUFBSyxZQUFZLGNBQWMsU0FBUyxPQUFPLFFBQVE7QUFBQSxNQUN6RCxTQUFTLE9BQU87QUFDZCxhQUFLLE1BQU0sU0FBVSxNQUFnQixPQUFPLEVBQUU7QUFBQSxNQUNoRDtBQUFBLElBQ0Y7QUFBQSxJQUVBLFNBQWU7QUFDYixZQUFNLFVBQVUsS0FBSyxpQkFBaUIsU0FBWSxTQUFZLGVBQWUsS0FBSyxZQUFZO0FBQzlGLFdBQUssWUFBWSxJQUFJLGFBQWEsV0FBVyxJQUFJO0FBQ2pELFdBQUssU0FBUyxNQUFNO0FBQ3BCLFdBQUssY0FBYyxLQUFLLFNBQVM7QUFDakMsV0FBSyxVQUFVLFFBQVEsT0FBTztBQUM5QixXQUFLLFVBQVUsUUFBUSxTQUFTLEtBQUssU0FBUyxnQkFBZ0I7QUFDOUQsV0FBSyxrQkFBa0I7QUFDdkIsV0FBSyxXQUFXO0FBQ2hCLFdBQUssWUFBWSxTQUFTLElBQUksS0FBSyxVQUFVLElBQUk7QUFBQSxJQUNuRDtBQUFBO0FBQUE7QUFBQTtBQUFBLElBTUEsWUFBWSxXQUE0QixTQUFpQixPQUFtQixVQUE0QjtBQUN0RyxZQUFNLFNBQTJCO0FBQUEsUUFDL0I7QUFBQSxRQUNBO0FBQUEsUUFDQSxNQUFNLEtBQUssVUFBVTtBQUFBLE1BQ3ZCO0FBQ0EsVUFBSSxVQUFVLE9BQVcsUUFBTyxRQUFRO0FBQ3hDLFVBQUksYUFBYSxPQUFXLFFBQU8sV0FBVztBQUM5QyxXQUFLLGNBQWMsSUFBSSxZQUE4QixlQUFlLEVBQUUsUUFBUSxTQUFTLE1BQU0sVUFBVSxLQUFLLENBQUMsQ0FBQztBQUFBLElBQ2hIO0FBQUEsSUFFQSxxQkFBcUIsV0FBc0IsTUFBNkI7QUFDdEUsWUFBTSxVQUFVLGlCQUFpQixXQUFXLElBQUk7QUFDaEQsVUFBSTtBQUNKLFVBQUk7QUFDRixnQkFBUSxLQUFLLFVBQVUsSUFBSSxPQUFPO0FBQUEsTUFDcEMsUUFBUTtBQUNOLGdCQUFRO0FBQUEsTUFDVjtBQUNBLFdBQUssWUFBWSxNQUFNLFNBQVMsS0FBSztBQUFBLElBQ3ZDO0FBQUEsSUFFQSxXQUFXLFNBQWlCLEtBQWEsT0FBOEIsT0FBc0I7QUFDM0YsWUFBTSxTQUEwQixFQUFFLFNBQVMsS0FBSyxNQUFNO0FBQ3RELFVBQUksVUFBVSxPQUFXLFFBQU8sUUFBUTtBQUN4QyxXQUFLLGNBQWMsSUFBSSxZQUE2QixjQUFjLEVBQUUsUUFBUSxTQUFTLE1BQU0sVUFBVSxLQUFLLENBQUMsQ0FBQztBQUFBLElBQzlHO0FBQUEsSUFFQSxXQUFXLE9BQXNCO0FBQy9CLFlBQU0sU0FBMEIsRUFBRSxNQUFNO0FBQ3hDLFdBQUssY0FBYyxJQUFJLFlBQTZCLGNBQWMsRUFBRSxRQUFRLFNBQVMsTUFBTSxVQUFVLEtBQUssQ0FBQyxDQUFDO0FBQUEsSUFDOUc7QUFBQSxJQUVBLGVBQWUsU0FBOEI7QUFDM0MsVUFBSSxRQUEwQjtBQUM5QixVQUFJLFlBQVksTUFBTTtBQUNwQixZQUFJO0FBQ0Ysa0JBQVEsS0FBSyxVQUFVLElBQUksT0FBTztBQUFBLFFBQ3BDLFFBQVE7QUFDTixrQkFBUTtBQUFBLFFBQ1Y7QUFBQSxNQUNGO0FBQ0EsWUFBTSxTQUE4QixFQUFFLFNBQVMsTUFBTTtBQUNyRCxXQUFLO0FBQUEsUUFDSCxJQUFJLFlBQWlDLGtCQUFrQixFQUFFLFFBQVEsU0FBUyxNQUFNLFVBQVUsS0FBSyxDQUFDO0FBQUEsTUFDbEc7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVBLFdBQVMsYUFBYSxPQUFrQixNQUEyQjtBQUNqRSxZQUFRLE1BQU07QUFBQSxNQUNaLEtBQUs7QUFDSCxZQUFJLE9BQU8sVUFBVSxTQUFVLFFBQU87QUFDdEMsWUFBSSxZQUFZLEtBQUssRUFBRyxRQUFPO0FBQy9CLGVBQU8sT0FBTyxLQUFLO0FBQUEsTUFDckIsS0FBSyxVQUFVO0FBQ2IsWUFBSSxPQUFPLFVBQVUsU0FBVSxRQUFPO0FBQ3RDLFlBQUksT0FBTyxVQUFVLFVBQVU7QUFDN0IsZ0JBQU0sU0FBUyxnQkFBZ0IsS0FBSztBQUNwQyxjQUFJLFdBQVcsS0FBTSxRQUFPO0FBQUEsUUFDOUI7QUFDQSxlQUFPO0FBQUEsTUFDVDtBQUFBLE1BQ0EsS0FBSztBQUNILFlBQUksT0FBTyxVQUFVLFVBQVcsUUFBTztBQUN2QyxZQUFJLE9BQU8sVUFBVSxVQUFVO0FBQzdCLGNBQUksTUFBTSxLQUFLLE1BQU0sT0FBUSxRQUFPO0FBQ3BDLGNBQUksTUFBTSxLQUFLLE1BQU0sUUFBUyxRQUFPO0FBQUEsUUFDdkM7QUFDQSxlQUFPLFFBQVEsS0FBSztBQUFBLE1BQ3RCLEtBQUs7QUFDSCxlQUFPO0FBQUEsTUFDVCxLQUFLO0FBQ0gsZUFBTyxhQUFhLEtBQUssSUFBSSxRQUFRLENBQUM7QUFBQSxNQUN4QyxLQUFLO0FBQ0gsZUFBTyxNQUFNLFFBQVEsS0FBSyxJQUFJLFFBQVEsQ0FBQztBQUFBLE1BQ3pDO0FBQ0UsZUFBTztBQUFBLElBQ1g7QUFBQSxFQUNGO0FBRUEsV0FBUyxpQkFBaUIsV0FBc0IsV0FBb0M7QUFDbEYsWUFBUSxVQUFVLE1BQU07QUFBQSxNQUN0QixLQUFLO0FBQ0gsZUFBTyxhQUFhLFVBQVUsUUFBUSxjQUFjLFNBQVMsVUFBVSxjQUFjLFVBQVUsT0FBTztBQUFBLE1BQ3hHO0FBQ0UsZUFBTyxVQUFVO0FBQUEsSUFDckI7QUFBQSxFQUNGO0FBRUEsTUFBSSxPQUFPLG1CQUFtQixlQUFlLENBQUMsZUFBZSxJQUFJLG9CQUFvQixHQUFHO0FBQ3RGLG1CQUFlLE9BQU8sc0JBQXNCLFVBQVU7QUFBQSxFQUN4RDs7O0FDOWlDQSxNQUFNQyxtQkFBcUM7QUFBQSxJQUN6QyxRQUFRO0FBQUEsSUFDUixVQUFVO0FBQUEsSUFDVixPQUFPO0FBQUEsSUFDUCxlQUFlO0FBQUEsSUFDZixhQUFhO0FBQUEsSUFDYixnQkFBZ0I7QUFBQSxJQUNoQixVQUFVO0FBQUEsSUFDVixVQUFVO0FBQUEsSUFDVixVQUFVO0FBQUEsSUFDVixnQkFBZ0I7QUFBQSxJQUNoQixrQkFBa0I7QUFBQSxJQUNsQixrQkFBa0I7QUFBQSxJQUNsQixhQUFhO0FBQUEsSUFDYixhQUFhO0FBQUEsSUFDYixVQUFVO0FBQUEsSUFDVixZQUFZO0FBQUEsSUFDWixjQUFjO0FBQUEsSUFDZCxnQkFBZ0I7QUFBQSxFQUNsQjtBQUVBLE1BQU0sU0FBb0I7QUFBQSxJQUN4QixNQUFNO0FBQUEsSUFDTixTQUFTO0FBQUEsSUFDVCxhQUFhO0FBQUEsSUFDYixRQUFRO0FBQUEsSUFDUixPQUFPO0FBQUEsSUFDUCxTQUFTO0FBQUEsSUFDVCxNQUFNLENBQUMsUUFBUSxVQUFVLGVBQWU7QUFBQSxJQUN4QyxZQUFZO0FBQUEsTUFDVixNQUFNO0FBQUEsTUFDTixTQUFTO0FBQUEsSUFDWDtBQUFBLElBQ0EsVUFBVTtBQUFBLE1BQ1IsT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLFFBQ1IsTUFBTTtBQUFBLFFBQ04sUUFBUTtBQUFBLFFBQ1IsY0FBYztBQUFBLE1BQ2hCO0FBQUEsTUFDQSxRQUFRO0FBQUEsUUFDTixVQUFVO0FBQUEsUUFDVixVQUFVO0FBQUEsTUFDWjtBQUFBLElBQ0Y7QUFBQSxJQUNBLFdBQVc7QUFBQSxJQUNYLFVBQ0U7QUFBQSxJQUVGLGFBQWEsQ0FBQztBQUFBLElBQ2QsWUFBWSxDQUFDO0FBQUEsSUFDYixPQUFPO0FBQUEsRUFDVDtBQVVBLFdBQVMsTUFBeUIsVUFBcUI7QUFDckQsVUFBTSxVQUFVLFNBQVMsY0FBaUIsUUFBUTtBQUNsRCxRQUFJLENBQUMsUUFBUyxPQUFNLElBQUksTUFBTSxvQkFBb0IsUUFBUSxFQUFFO0FBQzVELFdBQU87QUFBQSxFQUNUO0FBRUEsTUFBTSxTQUFTLE1BQWtCLFNBQVM7QUFDMUMsTUFBTSxjQUFjLE1BQXlCLFFBQVE7QUFDckQsTUFBTSxpQkFBaUIsTUFBeUIsV0FBVztBQUMzRCxNQUFNLGNBQWMsTUFBdUIsZUFBZTtBQUMxRCxNQUFNLGFBQWEsTUFBTSxLQUFLLFNBQVMsaUJBQW1DLDJCQUEyQixDQUFDO0FBRXRHLE1BQU0sV0FBVyxNQUFtQixZQUFZO0FBQ2hELE1BQU0sWUFBWSxNQUFtQixhQUFhO0FBQ2xELE1BQU0sYUFBYSxNQUFtQixjQUFjO0FBQ3BELE1BQU0sa0JBQWtCLE1BQW1CLG1CQUFtQjtBQUM5RCxNQUFNLGVBQWUsTUFBbUIsZ0JBQWdCO0FBRXhELE1BQU0sa0JBQWtCLE1BQXlCLGFBQWE7QUFDOUQsTUFBTSxpQkFBaUIsTUFBeUIsV0FBVztBQUMzRCxNQUFNLGtCQUFrQixNQUF5QixhQUFhO0FBQzlELE1BQU0scUJBQXFCLE1BQXlCLGdCQUFnQjtBQUVwRSxNQUFNLGFBQWEsTUFBbUIsY0FBYztBQUNwRCxNQUFNLGFBQWEsTUFBbUIsY0FBYztBQUNwRCxNQUFNLFNBQVMsTUFBMkIsU0FBUztBQUNuRCxNQUFNLGNBQWMsTUFBbUIsZUFBZTtBQUN0RCxNQUFNLG1CQUFtQixNQUF5QixjQUFjO0FBRWhFLE1BQU0sT0FBTyxNQUFNLEtBQUssU0FBUyxpQkFBb0MsTUFBTSxDQUFDO0FBQzVFLE1BQU0sVUFBVSxNQUFtQixPQUFPO0FBRTFDLE1BQU0sU0FBUyxvQkFBSSxJQUF5QjtBQUM1QyxhQUFXLE9BQU8sTUFBTTtBQUN0QixVQUFNLFVBQVUsSUFBSSxhQUFhLGVBQWU7QUFDaEQsUUFBSSxDQUFDLFFBQVM7QUFDZCxVQUFNLFFBQVEsU0FBUyxlQUFlLE9BQU87QUFDN0MsUUFBSSxNQUFPLFFBQU8sSUFBSSxJQUFJLElBQUksS0FBSztBQUFBLEVBQ3JDO0FBRUEsTUFBTSxTQUFTLElBQUksZ0JBQWdCLE9BQU8sU0FBUyxNQUFNO0FBQ3pELE1BQU0saUJBQWlCLE9BQU8sSUFBSSxPQUFPO0FBQ3pDLE1BQU0sZUFBZSxrQkFBa0IsZ0JBQWdCLFNBQVMsY0FBYyxJQUFJLGlCQUFpQkEsaUJBQWdCO0FBQ25ILE1BQU0saUJBQW9DO0FBQUEsSUFDeEMsR0FBR0E7QUFBQSxJQUNILE9BQU87QUFBQSxJQUNQLFVBQVUsT0FBTyxJQUFJLFVBQVUsTUFBTTtBQUFBLEVBQ3ZDO0FBRUEsTUFBSSxrQkFBa0I7QUFDdEIsTUFBSTtBQUNKLE1BQUk7QUFFSixXQUFTLFVBQTZDLEtBQVEsT0FBbUM7QUFDL0Y7QUFBQyxJQUFDLE9BQThDLEdBQUcsSUFBSTtBQUN2RCxRQUFJLENBQUMsZ0JBQWlCLGlCQUFnQjtBQUFBLEVBQ3hDO0FBRUEsV0FBUyxhQUFhLFNBQWtDO0FBQ3RELHNCQUFrQjtBQUNsQixlQUFXLENBQUMsS0FBSyxLQUFLLEtBQUssT0FBTyxRQUFRLE9BQU8sR0FBRztBQUNsRDtBQUFDLE1BQUMsT0FBOEMsR0FBRyxJQUFJO0FBQUEsSUFDekQ7QUFDQSxzQkFBa0I7QUFDbEIsa0JBQWM7QUFDZCxvQkFBZ0I7QUFBQSxFQUNsQjtBQUVBLFdBQVMsZ0JBQXNCO0FBQzdCLFVBQU0sVUFBVSxPQUFPO0FBRXZCLGdCQUFZLFFBQVEsT0FBTyxRQUFRLFVBQVUsV0FBVyxRQUFRLFFBQVE7QUFDeEUsbUJBQWUsUUFDYixRQUFRLGFBQWEsT0FBTyxTQUFTLFFBQVEsYUFBYSxRQUFRLFVBQVUsT0FBTyxRQUFRLFFBQVE7QUFFckcsZUFBVyxTQUFTLFNBQVMsaUJBQW1DLDJCQUEyQixHQUFHO0FBQzVGLFlBQU0sTUFBTSxNQUFNLFFBQVE7QUFDMUIsVUFBSSxJQUFLLE9BQU0sUUFBUSxPQUFPLFFBQVEsR0FBRyxDQUFDO0FBQUEsSUFDNUM7QUFFQSxlQUFXLFNBQVMsU0FBUyxpQkFBbUMsb0JBQW9CLEdBQUc7QUFDckYsWUFBTSxNQUFNLE1BQU0sUUFBUTtBQUMxQixVQUFJLElBQUssT0FBTSxVQUFVLFFBQVEsR0FBRztBQUFBLElBQ3RDO0FBRUEsZUFBVyxTQUFTLFlBQVk7QUFDOUIsWUFBTSxVQUFVLE1BQU0sVUFBVSxRQUFRO0FBQUEsSUFDMUM7QUFFQSxnQkFBWTtBQUNaLGVBQVc7QUFBQSxFQUNiO0FBRUEsV0FBUyxrQkFBd0I7QUFDL0IsZUFBVztBQUNYLGdCQUFZO0FBQ1osZUFBVztBQUFBLEVBQ2I7QUFFQSxXQUFTLGNBQW9CO0FBQzNCLFVBQU0sUUFBUSxPQUFPO0FBQ3JCLGVBQVcsY0FBYyxRQUFRLG9CQUFvQjtBQUNyRCxjQUFVLFVBQVUsT0FBTyxjQUFjLEtBQUs7QUFDOUMsY0FBVSxVQUFVLE9BQU8sY0FBYyxDQUFDLEtBQUs7QUFDL0Msb0JBQWdCLFdBQVcsQ0FBQztBQUFBLEVBQzlCO0FBRUEsV0FBUyxhQUFtQjtBQUMxQixVQUFNLFdBQVcsT0FBTztBQUN4QixhQUFTLGNBQWMsV0FBVyxjQUFjO0FBQ2hELGFBQVMsVUFBVSxPQUFPLFlBQVksUUFBUTtBQUFBLEVBQ2hEO0FBRUEsV0FBUyxnQkFBZ0IsT0FBdUI7QUFDOUMsV0FBTyxNQUFNLFFBQVEsTUFBTSxPQUFPLEVBQUUsUUFBUSxNQUFNLFFBQVEsRUFBRSxRQUFRLE1BQU0sTUFBTSxFQUFFLFFBQVEsTUFBTSxNQUFNO0FBQUEsRUFDeEc7QUFFQSxXQUFTLGNBQWMsT0FBdUI7QUFDNUMsV0FBTyxNQUFNLFFBQVEsTUFBTSxPQUFPLEVBQUUsUUFBUSxNQUFNLE1BQU0sRUFBRSxRQUFRLE1BQU0sTUFBTTtBQUFBLEVBQ2hGO0FBRUEsV0FBUyxjQUFjLEtBQXFCO0FBQzFDLFdBQU8sSUFBSSxRQUFRLHNCQUFzQixPQUFPLEVBQUUsWUFBWTtBQUFBLEVBQ2hFO0FBRUEsV0FBUyxhQUFtQjtBQUMxQixVQUFNLFVBQVUsT0FBTztBQUN2QixVQUFNLGFBQWEsT0FBTyxRQUFRLE9BQU8sRUFDdEMsSUFBSSxDQUFDLENBQUMsS0FBSyxLQUFLLE1BQU07QUFDckIsWUFBTSxhQUFhLE9BQU8sVUFBVSxZQUFZLFVBQVUsT0FBTyxLQUFLLFVBQVUsS0FBSyxJQUFJLE9BQU8sS0FBSztBQUNyRyxhQUFPLEtBQUssY0FBYyxHQUFHLENBQUMsS0FBSyxnQkFBZ0IsVUFBVSxDQUFDO0FBQUEsSUFDaEUsQ0FBQyxFQUNBLEtBQUssSUFBSTtBQUVaLGVBQVcsY0FBYztBQUFBLEVBQXdCLFVBQVU7QUFBQTtBQUFBLEVBQVE7QUFBQSxNQUNqRSxPQUFPLGNBQWMsQ0FBQztBQUFBLElBQ3hCLENBQUM7QUFBQTtBQUFBLEVBQ0g7QUFFQSxXQUFTLGFBQW1CO0FBQzFCLGVBQVcsY0FBYyxPQUFPLGNBQWMsQ0FBQztBQUFBLEVBQ2pEO0FBRUEsV0FBUyxXQUFXLFFBQVEsT0FBYTtBQUN2QyxRQUFJLENBQUMsVUFBVSxTQUFTLGtCQUFrQixVQUFVLFlBQVksZ0JBQWdCLElBQUs7QUFDckYsV0FBTyxRQUFRLE9BQU8sY0FBYyxDQUFDO0FBQUEsRUFDdkM7QUFFQSxXQUFTLGdCQUFzQjtBQUM3QixlQUFXO0FBQ1gsZUFBVztBQUNYLGVBQVc7QUFBQSxFQUNiO0FBRUEsV0FBUyxxQkFBcUIsT0FBMkI7QUFDdkQsUUFBSSxVQUFVLEtBQU0sUUFBTztBQUMzQixRQUFJLE9BQU8sVUFBVSxTQUFVLFFBQU8sS0FBSyxVQUFVLEtBQUs7QUFDMUQsV0FBTztBQUFBLEVBQ1Q7QUFFQSxXQUFTLGNBQW9CO0FBQzNCLFFBQUksZ0JBQWdCLFFBQVc7QUFDN0IsYUFBTyxhQUFhLFdBQVc7QUFDL0Isb0JBQWM7QUFBQSxJQUNoQjtBQUVBLFVBQU0sT0FBTyxPQUFPLE1BQU0sS0FBSztBQUMvQixRQUFJLENBQUMsTUFBTTtBQUNULGtCQUFZLGNBQWM7QUFDMUI7QUFBQSxJQUNGO0FBRUEsUUFBSTtBQUNKLFFBQUk7QUFDRixlQUFTLEtBQUssTUFBTSxJQUFJO0FBQUEsSUFDMUIsU0FBUyxPQUFPO0FBQ2Qsa0JBQVksY0FBYyxpQkFBa0IsTUFBZ0IsT0FBTztBQUNuRTtBQUFBLElBQ0Y7QUFFQSxRQUFJO0FBQ0YsYUFBTyxPQUFPLHFCQUFxQixNQUFNO0FBQ3pDLGFBQU8sVUFBVTtBQUNqQixrQkFBWSxjQUFjO0FBQzFCLGlCQUFXO0FBQ1gsaUJBQVc7QUFDWCxrQkFBWTtBQUNaLGlCQUFXO0FBQ1gsc0JBQWdCLGNBQWM7QUFDOUIsbUJBQWEsY0FBYztBQUFBLElBQzdCLFNBQVMsT0FBTztBQUNkLGtCQUFZLGNBQWMscUJBQXNCLE1BQWdCLE9BQU87QUFBQSxJQUN6RTtBQUFBLEVBQ0Y7QUFFQSxXQUFTLFlBQVksS0FBd0IsUUFBUSxPQUFhO0FBQ2hFLGVBQVcsUUFBUSxNQUFNO0FBQ3ZCLFlBQU0sV0FBVyxTQUFTO0FBQzFCLFdBQUssYUFBYSxpQkFBaUIsT0FBTyxRQUFRLENBQUM7QUFDbkQsV0FBSyxXQUFXLFdBQVcsSUFBSTtBQUMvQixZQUFNLFFBQVEsT0FBTyxJQUFJLEtBQUssRUFBRTtBQUNoQyxVQUFJLE1BQU8sT0FBTSxTQUFTLENBQUM7QUFBQSxJQUM3QjtBQUNBLFFBQUksTUFBTyxLQUFJLE1BQU07QUFBQSxFQUN2QjtBQUVBLGlCQUFlLFNBQVMsTUFBZ0M7QUFDdEQsUUFBSTtBQUNGLFVBQUksVUFBVSxXQUFXLFdBQVc7QUFDbEMsY0FBTSxVQUFVLFVBQVUsVUFBVSxJQUFJO0FBQ3hDLGVBQU87QUFBQSxNQUNUO0FBQUEsSUFDRixRQUFRO0FBQUEsSUFFUjtBQUVBLFFBQUk7QUFDRixZQUFNLE9BQU8sU0FBUyxjQUFjLFVBQVU7QUFDOUMsV0FBSyxRQUFRO0FBQ2IsV0FBSyxNQUFNLFdBQVc7QUFDdEIsV0FBSyxNQUFNLFVBQVU7QUFDckIsZUFBUyxLQUFLLFlBQVksSUFBSTtBQUM5QixXQUFLLE9BQU87QUFDWixZQUFNLFNBQVMsT0FBTyxTQUFTLGdCQUFnQixhQUFhLFNBQVMsWUFBWSxNQUFNLElBQUk7QUFDM0YsV0FBSyxPQUFPO0FBQ1osYUFBTztBQUFBLElBQ1QsUUFBUTtBQUNOLGFBQU87QUFBQSxJQUNUO0FBQUEsRUFDRjtBQUVBLFdBQVMsWUFBa0I7QUFDekIsV0FBTyxPQUFPO0FBQ2QsV0FBTyxVQUFVO0FBQ2pCLGdCQUFZLGNBQWM7QUFDMUIsZUFBVyxJQUFJO0FBQ2Ysa0JBQWM7QUFDZCxnQkFBWTtBQUNaLGVBQVc7QUFDWCxvQkFBZ0IsY0FBYztBQUM5QixpQkFBYSxjQUFjO0FBQUEsRUFDN0I7QUFHQSxhQUFXLFNBQVMsaUJBQWlCO0FBQ25DLFVBQU0sU0FBUyxTQUFTLGNBQWMsUUFBUTtBQUM5QyxXQUFPLFFBQVE7QUFDZixXQUFPLGNBQWM7QUFDckIsZ0JBQVksWUFBWSxNQUFNO0FBQUEsRUFDaEM7QUFFQSxjQUFZLGlCQUFpQixVQUFVLE1BQU07QUFDM0MsY0FBVSxTQUFTLFlBQVksS0FBSztBQUFBLEVBQ3RDLENBQUM7QUFHRCxpQkFBZSxpQkFBaUIsVUFBVSxNQUFNO0FBQzlDLFVBQU0sUUFBUSxlQUFlO0FBQzdCLGNBQVUsWUFBWSxVQUFVLFNBQVMsT0FBTyxVQUFVLFVBQVUsUUFBUSxPQUFPLEtBQUssQ0FBQztBQUFBLEVBQzNGLENBQUM7QUFHRCxhQUFXLFNBQVMsWUFBWTtBQUM5QixVQUFNLGlCQUFpQixVQUFVLE1BQU07QUFDckMsVUFBSSxNQUFNLFFBQVMsV0FBVSxrQkFBa0IsTUFBTSxLQUF1QjtBQUFBLElBQzlFLENBQUM7QUFBQSxFQUNIO0FBR0EsYUFBVyxTQUFTLFNBQVMsaUJBQW1DLG9CQUFvQixHQUFHO0FBQ3JGLFVBQU0sTUFBTSxNQUFNLFFBQVE7QUFDMUIsUUFBSSxDQUFDLElBQUs7QUFDVixVQUFNLGlCQUFpQixVQUFVLE1BQU0sVUFBVSxLQUFLLE1BQU0sT0FBTyxDQUFDO0FBQUEsRUFDdEU7QUFHQSxhQUFXLFNBQVMsU0FBUyxpQkFBbUMsMkJBQTJCLEdBQUc7QUFDNUYsVUFBTSxNQUFNLE1BQU0sUUFBUTtBQUMxQixRQUFJLENBQUMsSUFBSztBQUNWLFVBQU0saUJBQWlCLFNBQVMsTUFBTTtBQUNwQyxZQUFNLFFBQVEsT0FBTyxNQUFNLEtBQUs7QUFDaEMsWUFBTSxVQUFVLE9BQU8sTUFBTSxPQUFPLENBQUM7QUFDckMsVUFBSSxDQUFDLE9BQU8sU0FBUyxLQUFLLEtBQUssUUFBUSxRQUFTO0FBQ2hELGdCQUFVLEtBQUssS0FBSztBQUFBLElBQ3RCLENBQUM7QUFBQSxFQUNIO0FBR0EsTUFBTSxVQUFtRDtBQUFBLElBQ3ZELFNBQVMsT0FBTyxFQUFFLEdBQUdBLGtCQUFpQixPQUFPLGdCQUFnQjtBQUFBLElBQzdELFFBQVEsT0FBTztBQUFBLE1BQ2IsR0FBRyxPQUFPO0FBQUEsTUFDVixVQUFVO0FBQUEsTUFDVixhQUFhO0FBQUEsTUFDYixVQUFVO0FBQUEsTUFDVixVQUFVO0FBQUEsSUFDWjtBQUFBLElBQ0EsU0FBUyxPQUFPO0FBQUEsTUFDZCxHQUFHLE9BQU87QUFBQSxNQUNWLFVBQVU7QUFBQSxNQUNWLFFBQVE7QUFBQSxNQUNSLGFBQWE7QUFBQSxNQUNiLGVBQWU7QUFBQSxNQUNmLFVBQVU7QUFBQSxNQUNWLGdCQUFnQjtBQUFBLE1BQ2hCLGtCQUFrQjtBQUFBLElBQ3BCO0FBQUEsRUFDRjtBQUVBLGFBQVcsVUFBVSxTQUFTLGlCQUFvQyxlQUFlLEdBQUc7QUFDbEYsV0FBTyxpQkFBaUIsU0FBUyxNQUFNO0FBQ3JDLFlBQU0sU0FBUyxRQUFRLE9BQU8sUUFBUSxVQUFVLEVBQUU7QUFDbEQsVUFBSSxPQUFRLGNBQWEsT0FBTyxDQUFDO0FBQUEsSUFDbkMsQ0FBQztBQUFBLEVBQ0g7QUFHQSxxQkFBbUIsaUJBQWlCLFNBQVMsTUFBTTtBQUNqRCxpQkFBYSxFQUFFLEdBQUdBLGtCQUFpQixPQUFPLGdCQUFnQixDQUFDO0FBQUEsRUFDN0QsQ0FBQztBQUVELGtCQUFnQixpQkFBaUIsU0FBUyxTQUFTO0FBRW5ELGtCQUFnQixpQkFBaUIsU0FBUyxNQUFNO0FBQzlDLFdBQU8sVUFBVTtBQUNqQixnQkFBWTtBQUFBLEVBQ2QsQ0FBQztBQUVELGlCQUFlLGlCQUFpQixTQUFTLE1BQU07QUFDN0MsV0FBTyxTQUFTLHVCQUF1QjtBQUFBLEVBQ3pDLENBQUM7QUFFRCxjQUFZLGlCQUFpQixVQUFVLENBQUMsVUFBVTtBQUNoRCxVQUFNLGVBQWU7QUFBQSxFQUN2QixDQUFDO0FBR0QsYUFBVyxPQUFPLE1BQU07QUFDdEIsUUFBSSxpQkFBaUIsU0FBUyxNQUFNLFlBQVksR0FBRyxDQUFDO0FBQUEsRUFDdEQ7QUFFQSxVQUFRLGlCQUFpQixXQUFXLENBQUMsVUFBVTtBQUM3QyxVQUFNLFNBQVUsTUFBTSxRQUEyQixRQUEyQixNQUFNO0FBQ2xGLFFBQUksQ0FBQyxPQUFRO0FBQ2IsVUFBTSxRQUFRLEtBQUssUUFBUSxNQUFNO0FBQ2pDLFFBQUksUUFBUSxFQUFHO0FBRWYsUUFBSTtBQUNKLFFBQUksTUFBTSxRQUFRLGFBQWMsU0FBUSxRQUFRLEtBQUssS0FBSztBQUFBLGFBQ2pELE1BQU0sUUFBUSxZQUFhLFNBQVEsUUFBUSxJQUFJLEtBQUssVUFBVSxLQUFLO0FBQUEsYUFDbkUsTUFBTSxRQUFRLE9BQVEsUUFBTztBQUFBLGFBQzdCLE1BQU0sUUFBUSxNQUFPLFFBQU8sS0FBSyxTQUFTO0FBQUEsUUFDOUM7QUFFTCxVQUFNLGVBQWU7QUFDckIsZ0JBQVksS0FBSyxJQUFJLEdBQUcsSUFBSTtBQUFBLEVBQzlCLENBQUM7QUFHRCxtQkFBaUIsaUJBQWlCLFNBQVMsWUFBWTtBQUNyRCxVQUFNLFlBQVksS0FBSyxLQUFLLENBQUMsUUFBUSxJQUFJLGFBQWEsZUFBZSxNQUFNLE1BQU07QUFDakYsUUFBSTtBQUVKLFFBQUksV0FBVyxPQUFPLGFBQWMsUUFBTyxPQUFPO0FBQUEsYUFDekMsV0FBVyxPQUFPLFdBQVksUUFBTyxXQUFXLGVBQWU7QUFBQSxRQUNuRSxRQUFPLFdBQVcsZUFBZTtBQUV0QyxVQUFNLFNBQVMsTUFBTSxTQUFTLElBQUk7QUFDbEMscUJBQWlCLGNBQWMsU0FBUyxXQUFXO0FBQ25ELFdBQU8sYUFBYSxTQUFTO0FBQzdCLGdCQUFZLE9BQU8sV0FBVyxNQUFNO0FBQ2xDLHVCQUFpQixjQUFjO0FBQUEsSUFDakMsR0FBRyxJQUFJO0FBQUEsRUFDVCxDQUFDO0FBR0QsU0FBTyxpQkFBaUIsU0FBUyxNQUFNO0FBQ3JDLGdCQUFZLGNBQWM7QUFDMUIsUUFBSSxnQkFBZ0IsT0FBVyxRQUFPLGFBQWEsV0FBVztBQUM5RCxrQkFBYyxPQUFPLFdBQVcsYUFBYSxHQUFHO0FBQUEsRUFDbEQsQ0FBQztBQUVELFNBQU8saUJBQWlCLFFBQVEsTUFBTTtBQUNwQyxRQUFJLGdCQUFnQixPQUFXLGFBQVk7QUFBQSxFQUM3QyxDQUFDO0FBRUQsU0FBTyxpQkFBaUIsV0FBVyxDQUFDLFVBQVU7QUFDNUMsU0FBSyxNQUFNLFdBQVcsTUFBTSxZQUFZLE1BQU0sUUFBUSxTQUFTO0FBQzdELFlBQU0sZUFBZTtBQUNyQixrQkFBWTtBQUFBLElBQ2Q7QUFBQSxFQUNGLENBQUM7QUFHRCxTQUFPLGlCQUFpQixlQUFlLENBQUMsVUFBVTtBQUNoRCxVQUFNLFNBQVUsTUFBOEQ7QUFDOUUsaUJBQWEsY0FBYyxnQkFBZ0IsT0FBTyxTQUFTLElBQUksT0FBTyxXQUFXLEdBQUc7QUFDcEYsZ0JBQVksY0FBYztBQUMxQixrQkFBYztBQUNkLGdCQUFZO0FBQUEsRUFDZCxDQUFDO0FBRUQsU0FBTyxpQkFBaUIsY0FBYyxNQUFNO0FBQzFDLGdCQUFZO0FBQUEsRUFDZCxDQUFDO0FBRUQsU0FBTyxpQkFBaUIsa0JBQWtCLENBQUMsVUFBVTtBQUNuRCxVQUFNLFNBQVUsTUFBa0Q7QUFDbEUsb0JBQWdCLGNBQWMsYUFBYSxPQUFPLFdBQVcsTUFBTTtBQUFBLEVBQ3JFLENBQUM7QUFHRCxlQUFhLGNBQWM7QUFDM0IsU0FBTyxPQUFPO0FBQ2QsU0FBTyxVQUFVO0FBQ2pCLGFBQVcsSUFBSTtBQUNmLGdCQUFjO0FBQ2QsY0FBWTtBQUNaLGFBQVc7QUFDWCxrQkFBZ0IsY0FBYztBQUM5QixlQUFhLGNBQWM7IiwKICAibmFtZXMiOiBbImJ1dHRvbiIsICJyb3ciLCAiREVGQVVMVF9PUFRJT05TIl0KfQo=
