"use strict";(self.webpackChunkdocs=self.webpackChunkdocs||[]).push([["7113"],{28984:function(e,s,t){t.r(s),t.d(s,{default:()=>m,frontMatter:()=>l,metadata:()=>n,assets:()=>p,typstConfig:()=>c,toc:()=>h,contentTitle:()=>d});var n=JSON.parse('{"id":"languages/typst","title":"Typst","description":"Typst is a markup-based typesetting system that is designed to be as powerful","source":"@site/docs/languages/typst.mdx","sourceDirName":"languages","slug":"/languages/typst","permalink":"/docs/languages/typst","draft":false,"unlisted":false,"editUrl":"https://github.com/live-codes/livecodes/tree/develop/docs/docs/languages/typst.mdx","tags":[],"version":"current","frontMatter":{},"sidebar":"docsSidebar","previous":{"title":"TypeScript","permalink":"/docs/languages/typescript"},"next":{"title":"UnoCSS","permalink":"/docs/languages/unocss"}}'),i=t("85893"),a=t("50065"),r=t("11802");let l={},d="Typst",p={},c={markup:{language:"typst",content:`= Typst

*Typst* is a markup-based typesetting system that is designed to be as powerful as LaTeX while being much easier to learn and use.

== Features

- Markup with headings, lists, tables and figures
- Scripting with variables, functions and loops
- Inline and displayed math
- Packages from the Typst Universe

#let fib(n) = if n < 2 { n } else { fib(n - 1) + fib(n - 2) }

The first ten Fibonacci numbers are #range(10).map(n => str(fib(n))).join(", ").

$ sum_(i=1)^n i = (n (n + 1)) / 2 $

#table(
  columns: 2,
  [*Language*], [*LiveCodes*],
  [Typst], [Runs in your browser],
)
`},style:{language:"css",content:`body {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  margin: 0;
  padding: 1rem;
  background: #ececec;
  box-sizing: border-box;
}

svg {
  display: block;
  max-width: 100%;
  height: auto;
  background: #fff;
  box-shadow: 0 0 8px rgba(0, 0, 0, 0.15);
}`},editor:"auto"},h=[{value:"Basic Demo",id:"basic-demo",level:2},{value:"Usage",id:"usage",level:2},{value:"Packages",id:"packages",level:2},{value:"Language Info",id:"language-info",level:2},{value:"Name",id:"name",level:3},{value:"Extension",id:"extension",level:3},{value:"Editor",id:"editor",level:3},{value:"Compiler",id:"compiler",level:2},{value:"Version",id:"version",level:3},{value:"Limitations",id:"limitations",level:2},{value:"Starter Template",id:"starter-template",level:2},{value:"Links",id:"links",level:2}];function o(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",header:"header",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...(0,a.a)(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(s.header,{children:(0,i.jsx)(s.h1,{id:"typst",children:"Typst"})}),"\n",(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"https://typst.app/",children:"Typst"})," is a markup-based typesetting system that is designed to be as powerful\nas LaTeX while being much easier to learn and use."]}),"\n",(0,i.jsxs)(s.p,{children:["LiveCodes supports Typst with a live preview of the typeset document. Documents can use Typst's\nmarkup, styling, scripting and math features, as well as ",(0,i.jsx)(s.a,{href:"#packages",children:"packages from the Typst Universe"}),"."]}),"\n",(0,i.jsx)(s.h2,{id:"basic-demo",children:"Basic Demo"}),"\n","\n","\n",(0,i.jsx)(r.Z,{config:c,height:"80vh"}),"\n",(0,i.jsx)(s.h2,{id:"usage",children:"Usage"}),"\n",(0,i.jsxs)(s.p,{children:["Typst documents are written in the ",(0,i.jsx)(s.strong,{children:"markup"})," editor and previewed live as you type. See the\n",(0,i.jsx)(s.a,{href:"#starter-template",children:"starter template"})," for an example covering markup, styling, scripting, math, tables,\nfigures and packages."]}),"\n",(0,i.jsx)(r.Z,{template:"typst",height:"80vh"}),"\n",(0,i.jsx)(s.h2,{id:"packages",children:"Packages"}),"\n",(0,i.jsxs)(s.p,{children:["Typst packages can be imported directly in the document and are fetched from the\n",(0,i.jsx)(s.a,{href:"https://typst.app/universe/",children:"Typst Universe"})," when first used:"]}),"\n",(0,i.jsx)(s.pre,{children:(0,i.jsx)(s.code,{className:"language-typst",children:'#import "@preview/mmdr:0.2.2": mermaid\n\n#figure(\n  mermaid("graph LR; A[Typst markup] --\x3e B[Compiler]; B --\x3e C[SVG result];"),\n  caption: [A Mermaid diagram rendered by the mmdr package.],\n)\n'})}),"\n",(0,i.jsxs)(s.p,{children:["The example above uses ",(0,i.jsx)(s.a,{href:"https://typst.app/universe/package/mmdr",children:(0,i.jsx)(s.code,{children:"mmdr"})}),", which renders\n",(0,i.jsx)(s.a,{href:"https://mermaid.js.org/",children:"Mermaid"})," diagrams."]}),"\n",(0,i.jsxs)(s.p,{children:["Packages are addressed as ",(0,i.jsx)(s.code,{children:"@namespace/name:version"}),"; the packages in the Typst Universe use the\n",(0,i.jsx)(s.code,{children:"@preview"})," namespace. The first compile that imports a package downloads it, so it may take longer\nand requires a network connection. Packages must be compatible with the bundled Typst version (see\n",(0,i.jsx)(s.a,{href:"#compiler",children:"Compiler"}),")."]}),"\n",(0,i.jsx)(s.h2,{id:"language-info",children:"Language Info"}),"\n",(0,i.jsx)(s.h3,{id:"name",children:"Name"}),"\n",(0,i.jsx)(s.p,{children:(0,i.jsx)(s.code,{children:"typst"})}),"\n",(0,i.jsx)(s.h3,{id:"extension",children:"Extension"}),"\n",(0,i.jsx)(s.p,{children:(0,i.jsx)(s.code,{children:"typ"})}),"\n",(0,i.jsx)(s.h3,{id:"editor",children:"Editor"}),"\n",(0,i.jsx)(s.p,{children:(0,i.jsx)(s.code,{children:"markup"})}),"\n",(0,i.jsx)(s.h2,{id:"compiler",children:"Compiler"}),"\n",(0,i.jsxs)(s.p,{children:["The ",(0,i.jsx)(s.a,{href:"https://github.com/typst/typst",children:"Typst"})," compiler and renderer are compiled to WebAssembly and\npackaged by ",(0,i.jsx)(s.a,{href:"https://github.com/Myriad-Dreamin/typst.ts",children:"typst.ts"}),"."]}),"\n",(0,i.jsx)(s.h3,{id:"version",children:"Version"}),"\n",(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"typst.ts"})," v0.7.0 (Typst v0.14.2)"]}),"\n",(0,i.jsx)(s.h2,{id:"limitations",children:"Limitations"}),"\n",(0,i.jsxs)(s.ul,{children:["\n",(0,i.jsx)(s.li,{children:"Because the result is rendered as SVG, interactive PDF features (such as links and forms) are not\navailable."}),"\n"]}),"\n",(0,i.jsx)(s.h2,{id:"starter-template",children:"Starter Template"}),"\n",(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://livecodes.io/?template=typst",children:"https://livecodes.io/?template=typst"})}),"\n",(0,i.jsx)(s.h2,{id:"links",children:"Links"}),"\n",(0,i.jsxs)(s.ul,{children:["\n",(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"https://typst.app/",children:"Typst"})}),"\n",(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"https://typst.app/docs/",children:"Typst documentation"})}),"\n",(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"https://typst.app/universe/",children:"Typst Universe"})}),"\n",(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"https://github.com/typst/typst",children:"Typst GitHub repository"})}),"\n",(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"https://github.com/Myriad-Dreamin/typst.ts",children:"typst.ts"})}),"\n"]})]})}function m(e={}){let{wrapper:s}={...(0,a.a)(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(o,{...e})}):o(e)}}}]);