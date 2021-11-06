import parse from "html-react-parser";
import HtmlParser from "../styles/HtmlParser";

export default function renderHTML(html) {
  return <HtmlParser>{parse(html)}</HtmlParser>;
}
