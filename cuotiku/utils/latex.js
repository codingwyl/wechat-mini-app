/**
 * 零依赖离线 LaTeX 行内数学解析器（v1.4.1 · 支持 \left...\right 自适应括号、真分数、根号、顶标与上下标）
 */

const SYMBOLS = {
  alpha: "α", beta: "β", gamma: "γ", delta: "δ", theta: "θ", lambda: "λ",
  mu: "μ", pi: "π", rho: "ρ", sigma: "σ", phi: "φ", varphi: "φ", omega: "ω",
  Delta: "Δ", Sigma: "Σ", Omega: "Ω", infty: "∞",
  pm: "±", mp: "∓", cdot: "·", times: "×", div: "÷",
  le: "≤", leq: "≤", ge: "≥", geq: "≥", ne: "≠", neq: "≠", approx: "≈", equiv: "≡",
  in: "∈", notin: "∉", forall: "∀", exists: "∃",
  subset: "⊂", subseteq: "⊆", nsubset: "⊄", not: "",
  parallel: "∥", perp: "⊥", angle: "∠", triangle: "△", sim: "∽", cong: "≅",
  Rightarrow: "⇒", Leftarrow: "⇐", Leftrightarrow: "⇔", to: "→", rightarrow: "→",
  cap: "∩", cup: "∪", emptyset: "∅", complement: "∁",
  circ: "°", prime: "′", square: "□", ldots: "…", cdots: "⋯"
};

const OPERATORS = new Set([
  "sin", "cos", "tan", "cot", "sec", "csc",
  "ln", "log", "lg", "lim", "max", "min", "exp"
]);

const BIG_OPS = { sum: "∑", prod: "∏" };
const ACCENTS = new Set(["bar", "hat", "vec", "overline"]);
const SPACED_OPS = new Set(["=", "+", "−", "<", ">", "≤", "≥", "≠", "≈", "⇒", "⇔", "→", "∈", "⊂", "⊄", "∥", "⊥", "∽", "∩", "∪"]);

function tokenize(tex) {
  const tokens = [];
  let i = 0;
  const n = tex.length;

  while (i < n) {
    const ch = tex[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    if (ch === "\\") {
      if (i + 1 < n && !/[A-Za-z]/.test(tex[i + 1])) {
        const next = tex[i + 1];
        i += 2;
        if (next === "," || next === ";" || next === " " || next === ":") {
          tokens.push({ t: "space" });
        } else if (next !== "!") {
          tokens.push({ t: "sym", v: next });
        }
        continue;
      }
      let j = i + 1;
      while (j < n && /[A-Za-z]/.test(tex[j])) j++;
      const cmd = tex.slice(i + 1, j);
      i = j;
      if (cmd === "displaystyle") continue;
      if (cmd === "left" || cmd === "right") {
        while (i < n && /\s/.test(tex[i])) i++;
        let delim = "";
        if (i < n) {
          if (tex[i] === "\\" && i + 1 < n) {
            delim = tex[i + 1];
            i += 2;
          } else {
            delim = tex[i];
            i++;
          }
        }
        tokens.push({ t: cmd, v: delim === "." ? "" : delim });
        continue;
      }
      if (cmd === "not") {
        while (i < n && /\s/.test(tex[i])) i++;
        if (tex.slice(i, i + 7) === "\\subset") {
          i += 7;
          tokens.push({ t: "cmd", v: "nsubset" });
          continue;
        }
        if (tex.slice(i, i + 3) === "\\in") {
          i += 3;
          tokens.push({ t: "cmd", v: "notin" });
          continue;
        }
      }
      if (cmd === "text" || cmd === "mathrm") {
        while (i < n && /\s/.test(tex[i])) i++;
        if (tex[i] === "{") {
          let depth = 1;
          let k = i + 1;
          while (k < n && depth > 0) {
            if (tex[k] === "{") depth++;
            else if (tex[k] === "}") depth--;
            k++;
          }
          const inner = tex.slice(i + 1, k - 1);
          i = k;
          tokens.push({ t: "text", v: inner });
          continue;
        }
      }
      tokens.push({ t: "cmd", v: cmd });
      continue;
    }
    if (ch === "{" || ch === "}" || ch === "[" || ch === "]" || ch === "^" || ch === "_") {
      tokens.push({ t: ch });
      i++;
      continue;
    }
    if (ch === "'") {
      let primes = "";
      while (i < n && tex[i] === "'") {
        primes += "′";
        i++;
      }
      tokens.push({ t: "prime", v: primes });
      continue;
    }
    if (/[0-9]/.test(ch)) {
      let j = i;
      while (j < n && /[0-9.]/.test(tex[j])) j++;
      tokens.push({ t: "num", v: tex.slice(i, j) });
      i = j;
      continue;
    }
    if (/[A-Za-z]/.test(ch)) {
      tokens.push({ t: "var", v: ch });
      i++;
      continue;
    }
    if (ch === "-") {
      tokens.push({ t: "op", v: "−" });
    } else if ("=+<>|,()/:;!?±·×÷≤≥≠∈∀⊂⊄∥⊥△∽∠′°□".includes(ch)) {
      tokens.push({ t: "op", v: ch });
    } else {
      tokens.push({ t: "text", v: ch });
    }
    i++;
  }
  return tokens;
}

function hasTallNode(nodes) {
  if (!Array.isArray(nodes)) return false;
  return nodes.some((nd) => {
    if (!nd) return false;
    if (nd.k === "frac") return true;
    if (nd.c && hasTallNode(nd.c)) return true;
    if (nd.body && hasTallNode(nd.body)) return true;
    if (nd.base && hasTallNode(nd.base)) return true;
    return false;
  });
}

function parseTokens(tokens) {
  let pos = 0;
  const peek = () => tokens[pos] || null;
  const consume = () => tokens[pos++] || null;

  function parseGroup() {
    const tk = peek();
    if (!tk) return [];
    if (tk.t === "{") {
      consume();
      const items = [];
      while (peek() && peek().t !== "}") {
        items.push(parseAtomWithScripts());
      }
      if (peek() && peek().t === "}") consume();
      return items;
    }
    return [parseSingleAtom()];
  }

  function parseBracketGroup() {
    const tk = peek();
    if (!tk || tk.t !== "[") return null;
    consume();
    const items = [];
    while (peek() && peek().t !== "]") {
      items.push(parseAtomWithScripts());
    }
    if (peek() && peek().t === "]") consume();
    return items;
  }

  function parseSingleAtom() {
    const tk = consume();
    if (!tk) return { k: "txt", v: "" };

    if (tk.t === "{") {
      const items = [];
      while (peek() && peek().t !== "}") {
        items.push(parseAtomWithScripts());
      }
      if (peek() && peek().t === "}") consume();
      return { k: "row", c: items };
    }

    if (tk.t === "left") {
      const items = [];
      while (peek() && peek().t !== "right") {
        items.push(parseAtomWithScripts());
      }
      let close = "";
      if (peek() && peek().t === "right") {
        close = consume().v;
      }
      return {
        k: "fence",
        open: tk.v,
        close,
        c: items,
        tall: hasTallNode(items)
      };
    }

    if (tk.t === "right") {
      return { k: "op", v: tk.v, sp: false };
    }

    if (tk.t === "var") return { k: "var", v: tk.v };
    if (tk.t === "num") return { k: "num", v: tk.v };
    if (tk.t === "text") return { k: "txt", v: tk.v };
    if (tk.t === "space") return { k: "space", v: " " };
    if (tk.t === "prime") return { k: "prime", v: tk.v };
    if (tk.t === "sym") return { k: "op", v: tk.v, sp: false };

    if (tk.t === "op" || tk.t === "[" || tk.t === "]") {
      const v = tk.t === "op" ? tk.v : tk.t;
      return { k: "op", v, sp: SPACED_OPS.has(v) };
    }

    if (tk.t === "cmd") {
      const cmd = tk.v;
      if (cmd === "frac" || cmd === "dfrac" || cmd === "tfrac") {
        const num = parseGroup();
        const den = parseGroup();
        return { k: "frac", num, den };
      }
      if (cmd === "sqrt") {
        const idx = parseBracketGroup();
        const body = parseGroup();
        return { k: "sqrt", idx, body };
      }
      if (ACCENTS.has(cmd)) {
        const body = parseGroup();
        const accType = cmd === "overline" ? "bar" : cmd;
        return { k: "accent", acc: accType, body };
      }
      if (OPERATORS.has(cmd)) return { k: "func", v: cmd };
      if (BIG_OPS[cmd]) return { k: "bigop", v: BIG_OPS[cmd] };
      if (Object.prototype.hasOwnProperty.call(SYMBOLS, cmd)) {
        const sym = SYMBOLS[cmd];
        return { k: "op", v: sym, sp: SPACED_OPS.has(sym) };
      }
      return { k: "unknown", v: "\\" + cmd };
    }

    return { k: "txt", v: "" };
  }

  function parseAtomWithScripts() {
    const base = parseSingleAtom();
    let sup = null;
    let sub = null;

    while (peek() && (peek().t === "^" || peek().t === "_" || peek().t === "prime")) {
      const tk = consume();
      if (tk.t === "^") {
        const g = parseGroup();
        sup = sup ? sup.concat(g) : g;
      } else if (tk.t === "_") {
        const g = parseGroup();
        sub = sub ? sub.concat(g) : g;
      } else if (tk.t === "prime") {
        const pNode = { k: "prime", v: tk.v };
        sup = sup ? sup.concat([pNode]) : [pNode];
      }
    }

    if (sup || sub) {
      if (sup && !sub && sup.length === 1 && sup[0].k === "op" && sup[0].v === "°") {
        return { k: "row", c: [base, { k: "op", v: "°", sp: false }] };
      }
      if (sup && !sub && sup.every((x) => x.k === "prime")) {
        return { k: "row", c: [base, { k: "prime", v: sup.map((x) => x.v).join("") }] };
      }
      return { k: "script", base: [base], sup, sub };
    }
    return base;
  }

  const nodes = [];
  while (pos < tokens.length) {
    nodes.push(parseAtomWithScripts());
  }
  return nodes;
}

function parseMathText(input) {
  const str = String(input == null ? "" : input);
  if (!str.includes("$")) {
    return str ? [{ type: "text", value: str }] : [];
  }

  const segments = [];
  let i = 0;
  const n = str.length;

  while (i < n) {
    const start = str.indexOf("$", i);
    if (start === -1) {
      if (i < n) segments.push({ type: "text", value: str.slice(i) });
      break;
    }
    if (start > i) segments.push({ type: "text", value: str.slice(i, start) });
    const end = str.indexOf("$", start + 1);
    if (end === -1) {
      segments.push({ type: "text", value: str.slice(start) });
      break;
    }
    const tex = str.slice(start + 1, end).trim();
    if (tex) {
      const tokens = tokenize(tex);
      const nodes = parseTokens(tokens);
      segments.push({ type: "math", raw: tex, nodes });
    }
    i = end + 1;
  }
  return segments;
}

function validateLatex(input) {
  const str = String(input == null ? "" : input);
  const errors = [];
  const dollarCount = (str.match(/\$/g) || []).length;
  if (dollarCount % 2 !== 0) {
    errors.push("存在未闭合的 $ 符号");
    return errors;
  }

  function inspect(nodes) {
    if (!Array.isArray(nodes)) return;
    nodes.forEach((nd) => {
      if (!nd) return;
      if (nd.k === "unknown") errors.push(`未知 LaTeX 命令: ${nd.v}`);
      if (nd.c) inspect(nd.c);
      if (nd.num) inspect(nd.num);
      if (nd.den) inspect(nd.den);
      if (nd.idx) inspect(nd.idx);
      if (nd.body) inspect(nd.body);
      if (nd.base) inspect(nd.base);
      if (nd.sup) inspect(nd.sup);
      if (nd.sub) inspect(nd.sub);
    });
  }

  const segs = parseMathText(str);
  segs.forEach((s) => {
    if (s.type === "math") inspect(s.nodes);
  });
  return errors;
}

const SUP_MAP = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "n": "ⁿ", "m": "ᵐ", "+": "⁺", "−": "⁻", "-": "⁻" };
const SUB_MAP = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉" };

function nodesToReadable(nodes) {
  if (!Array.isArray(nodes)) return "";
  return nodes
    .map((nd) => {
      if (!nd) return "";
      if (nd.k === "var" || nd.k === "num" || nd.k === "txt" || nd.k === "func" || nd.k === "bigop" || nd.k === "prime" || nd.k === "space" || nd.k === "op") {
        return nd.v || "";
      }
      if (nd.k === "row") return nodesToReadable(nd.c);
      if (nd.k === "fence") return `${nd.open || ""}${nodesToReadable(nd.c)}${nd.close || ""}`;
      if (nd.k === "frac") {
        const num = nodesToReadable(nd.num);
        const den = nodesToReadable(nd.den);
        const nWrap = /[+−]/.test(num) ? `(${num})` : num;
        const dWrap = /[+−·() ]/.test(den) && !/^\(.*\)$/.test(den) ? `(${den})` : den;
        return `${nWrap}/${dWrap}`;
      }
      if (nd.k === "sqrt") {
        const idx = nd.idx ? nodesToReadable(nd.idx) : "";
        const body = nodesToReadable(nd.body);
        const bWrap = body.length > 1 ? `(${body})` : body;
        return `${idx ? idx + "次" : ""}√${bWrap}`;
      }
      if (nd.k === "accent") {
        const inner = nodesToReadable(nd.body);
        if (nd.acc === "bar") return inner + "̄";
        if (nd.acc === "hat") return inner + "̂";
        return inner;
      }
      if (nd.k === "script") {
        const base = nodesToReadable(nd.base);
        let subStr = "";
        let supStr = "";
        if (nd.sub) {
          const rawSub = nodesToReadable(nd.sub);
          subStr = rawSub.split("").every((c) => SUB_MAP[c])
            ? rawSub.split("").map((c) => SUB_MAP[c]).join("")
            : `_${rawSub}`;
        }
        if (nd.sup) {
          const rawSup = nodesToReadable(nd.sup);
          supStr = rawSup.split("").every((c) => SUP_MAP[c])
            ? rawSup.split("").map((c) => SUP_MAP[c]).join("")
            : `^(${rawSup})`;
        }
        return base + subStr + supStr;
      }
      return nd.v || "";
    })
    .join("");
}

function latexToReadable(input) {
  const segs = parseMathText(input);
  return segs.map((s) => (s.type === "text" ? s.value : nodesToReadable(s.nodes))).join("");
}

function stripLatex(input) {
  const raw = String(input == null ? "" : input);
  if (!raw.includes("$")) return raw;
  const readable = latexToReadable(raw);
  const plain = raw.replace(/\$|\\[a-zA-Z]+|[{}]/g, "");
  return `${readable} ${plain}`;
}

module.exports = {
  parseMathText,
  validateLatex,
  latexToReadable,
  stripLatex
};
