// Tests the CSS minifier on comments, spaces, strings and urls.
import { describe, it, expect } from 'vitest';
import { minifyCss } from './minifyCss.js';

describe('minifyCss', () => {
  it('removes comments, spaces and the last semicolon', () => {
    expect(minifyCss('/* hi */\na {\n  color : red;\n  margin: 0 auto;\n}\n')).toBe('a{color:red;margin:0 auto}');
  });
  it('keeps strings and urls as they are', () => {
    expect(minifyCss('a::after { content: "a  b;  c"; background: url( "x y.png" ) }')).toBe('a::after{content:"a  b;  c";background:url( "x y.png" )}');
  });
  it('keeps spaces inside values and calc', () => {
    expect(minifyCss('a { width: calc(100% - 10px); font: 12px / 1.5 Arial, sans-serif }')).toBe('a{width:calc(100% - 10px);font:12px / 1.5 Arial,sans-serif}');
  });
  it('keeps the space before a colon in a selector (descendant)', () => {
    expect(minifyCss('div :first-child { a: b }')).toBe('div :first-child{a:b}');
    expect(minifyCss('ul  li :not(.x) > a:hover , p ::before { color : red ; }')).toBe('ul li :not(.x)>a:hover,p ::before{color:red}');
  });
  it('trims colons in declarations and media queries', () => {
    expect(minifyCss('@media (min-width : 500px) {\n  a { color : red; }\n}')).toBe('@media (min-width:500px){a{color:red}}');
    expect(minifyCss('a { color: red; &:hover { color: blue } }')).toBe('a{color:red;&:hover{color:blue}}');
  });
  it('does not change anything inside quoted strings', () => {
    expect(minifyCss('a::after { content: "a  /* not a comment */  b" }')).toBe('a::after{content:"a  /* not a comment */  b"}');
    expect(minifyCss("a::after { content: '{ x ; y : z }' } /* gone */")).toBe("a::after{content:'{ x ; y : z }'}");
  });
  it('is shorter', () => {
    const css = 'body {\n  margin: 0;\n}\n';
    expect(minifyCss(css).length).toBeLessThan(css.length);
  });
});
