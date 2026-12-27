<p style="text-align: center; margin: 2rem 0;">
<a href="https://editor.umodoc.com/en" target="_blank"><img src="https://unpkg.com/@umoteam/editor-external@latest/static/logo.svg" alt="umodoc.com" width="280" /></a>
</p>

<p style="text-align: center;">
<a href="https://github.com/umodoc/editor/blob/main/LICENSE" target="_blank"><img src="https://img.shields.io/npm/l/@umoteam/editor" /></a>
<a href="https://www.npmjs.com/package/@umoteam/editor" target="_blank"><img src="https://img.shields.io/npm/v/@umoteam/editor" /></a>
<a href="https://www.npmjs.com/package/@umoteam/editor" target="_blank"><img src="https://img.shields.io/npm/dm/@umoteam/editor" /></a>
<a href="https://www.npmjs.com/package/@umoteam/editor" target="_blank"><img src="https://img.shields.io/npm/unpacked-size/@umoteam/editor" /></a>
<a href="https://github.com/umodoc/editor/commits" target="_blank"><img src="https://img.shields.io/github/commit-activity/m/umodoc/editor" /></a>
</p>

<p style="text-align: center;">English Documentation | <a href="https://dev.umodoc.com/products/cn/editor">[中文文档]</a></p>

## 中文介绍

Umo Editor 是一个基于 Vue3 和 Tiptap3 的本土化开源文档编辑器，提供类似于 Microsoft Word 的在线编辑功能和浏览体验，专为国人用户设计。它提供了强大的文档编辑能力和 AI 创作功能，支持分页模式和普通 Web 模式、Markdown 语法、富文本编辑、多种格式的节点插入、页面样式设置、文档导出与打印等功能。

此外，Umo Editor 还支持自定义扩展、多语言设置和暗色主题。同时我们提供了单独的文本预览组件 [Umo Viewer](https://github.com/umodoc/viewer)，用户可以在项目中使用该组件来预览文档。

Umo Editor 最大的特点是代码完全开源且自主可控，支持私有部署，您可以内网环境中使用，而无需担心数据安全问题。同时 Umo Editor 基于 Vue3 和 Tiptap3，两者都有丰富的生态系统和社区支持，在遇到问题时可以迅速得到解决。

## Introduction

Umo Editor is an open-source document editor based on Vue3 and Tiptap3, providing an online editing experience similar to Microsoft Word. It provides powerful document editing capabilities and AI-assisted creation features. Umo Editor supports pagination and normal web layout, Markdown syntax, rich text editing, insertion of various node types, page style settings, document export, and printing. Additionally, it supports custom extensions, multi-language settings, and a dark theme. Umo Editor also supports web layout, and you can use it as a regular rich text editor.

Additionally, Umo Editor supports custom extensions, multi-language settings, and dark theme. We also provide a standalone text preview component, [Umo Viewer](https://github.com/umodoc/viewer), which users can integrate into their projects to preview documents.

Umo Editor's largest feature is that its code is completely open source and controllable. It supports private deployment, allowing you to use it in an intranet environment without worrying about data security issues. At the same time, Umo Editor is based on Vue3 and Tiptap3, both of which have rich ecosystems and communities, making it easy to solve problems when needed.

As an independent Vue3 plugin, Umo Editor can be easily integrated into various Vue3 projects with zero configuration. For non-Vue3 projects, you can embed Umo Editor into your project via an iframe. see [Use in Non-Vue3 Projects](https://dev.umodoc.com/products/en/editor/getting-started#use-in-non-vue3-projects).

[Website](https://editor.umodoc.com/en) | [Documentation](https://dev.umodoc.com/products/en/editor) | [Playground](https://editor.umodoc.com/en/demo) | [GitHub](https://github.com/umodoc/editor) | [NPM](https://www.npmjs.com/package/@umoteam/editor)

## Umo Office

Umo Office is an embeddable office component suite built for business applications, with full support for on-premises deployment. Mount the unified entry component or import individual packages on demand to bring ten office apps (**Word, Excel, PPT, PDF, Mind, Draw, Canvas, Markdown, Pix, and Survey**) directly into your existing web pages. Documents are parsed, edited, and saved back to your backend in their native formats (such as DOCX, XLSX, PPTX, and PDF) right in the browser, while authentication, permissions, and file storage remain under your system's control. Vue 3 apps can mount the components directly, and React, Angular, or vanilla JS projects can integrate via the official embed SDK.

Beyond the ten core office apps, Umo Office provides modular extensions that you can adopt as needed:

- **Document Viewer ([Viewer](https://umodoc.com/products/viewer))**: A standalone read-only viewer for previewing 10+ office and project file types with outline navigation, search, password unlock, and printing.
- **Collaboration & Document Server ([Server](https://umodoc.com/server))**: An optional self-hosted companion server for real-time multi-user collaboration, unified document and template services, batch variable filling, and legacy office format conversion.
- **AI Agents ([AI](https://umodoc.com/ai))**: Context-aware in-editor AI sidebar and standalone chat components for drafting, rewriting with diff review, and tool execution across mainstream LLM providers.
- **Command-Line Tool ([CLI](https://umodoc.com/cli))**: A local CLI for inspecting, reading, editing, batch-populating template variables, and converting office documents in terminals and automation pipelines.
- **MCP Server ([MCP](https://umodoc.com/mcp))**: A standard Model Context Protocol server enabling AI clients and coding agents to read, edit, and generate office documents with structured precision.

Links: [Website](https://umodoc.com) | [Online Playground](https://umodoc.com/apps) | [Documentation](https://dev.umodoc.com)

<table>
  <tbody>
    <tr>
      <td width="50%" align="center">
        <img src="https://s3.umodoc.com/images/umo-office/word@2x.png" alt="Umo Word" />
        <br />
        <strong>Umo Word · Documents</strong>
      </td>
      <td width="50%" align="center">
        <img src="https://s3.umodoc.com/images/umo-office/excel@2x.png" alt="Umo Excel" />
        <br />
        <strong>Umo Excel · Spreadsheets</strong>
      </td>
    </tr>
    <tr>
      <td width="50%" align="center">
        <img src="https://s3.umodoc.com/images/umo-office/ppt@2x.png" alt="Umo PPT" />
        <br />
        <strong>Umo PPT · Presentations</strong>
      </td>
      <td width="50%" align="center">
        <img src="https://s3.umodoc.com/images/umo-office/pdf@2x.png" alt="Umo PDF" />
        <br />
        <strong>Umo PDF · PDF Editor</strong>
      </td>
    </tr>
    <tr>
      <td width="50%" align="center">
        <img src="https://s3.umodoc.com/images/umo-office/mind@2x.png" alt="Umo Mind" />
        <br />
        <strong>Umo Mind · Mind Maps</strong>
      </td>
      <td width="50%" align="center">
        <img src="https://s3.umodoc.com/images/umo-office/draw@2x.png" alt="Umo Draw" />
        <br />
        <strong>Umo Draw · Diagrams</strong>
      </td>
    </tr>
    <tr>
      <td width="50%" align="center">
        <img src="https://s3.umodoc.com/images/umo-office/canvas@2x.png" alt="Umo Canvas" />
        <br />
        <strong>Umo Canvas · Whiteboard</strong>
      </td>
      <td width="50%" align="center">
        <img src="https://s3.umodoc.com/images/umo-office/md@2x.png" alt="Umo Markdown" />
        <br />
        <strong>Umo Markdown · Markdown</strong>
      </td>
    </tr>
    <tr>
      <td width="50%" align="center">
        <img src="https://s3.umodoc.com/images/umo-office/pix@2x.png" alt="Umo Pix" />
        <br />
        <strong>Umo Pix · Image Editor</strong>
      </td>
      <td width="50%" align="center">
        <img src="https://s3.umodoc.com/images/umo-office/survey@2x.png" alt="Umo Survey" />
        <br />
        <strong>Umo Survey · Forms &amp; Surveys</strong>
      </td>
    </tr>
  </tbody>
</table>

## Umo Editor Mobile

Umo Editor Mobile is a mobile document editor built with Vue3 and Tiptap3. It supports the complete "preview + edit + save" workflow and can be integrated directly into business systems as a standalone editor. Rather than being a simple trimmed-down version of Umo Editor, it is an independent product redesigned for touch-first scenarios, with its own save state machine, auto-save, back-navigation guards, history, internationalization, theming, and extension capabilities. At the same time, it keeps its configuration, events, and method naming as aligned with Umo Editor as possible, helping teams achieve a more unified multi-platform integration at lower cost.

If you plan to support both desktop and mobile, we recommend abstracting a unified editor adapter layer in your business application first, so you can reuse the document model, configuration semantics, and save flow while reducing long-term maintenance costs.

- Website: [https://mobile.editor.umodoc.com/](https://mobile.editor.umodoc.com/)
- Mobile Playground: Visit [https://em.editor.umodoc.com/](https://em.editor.umodoc.com/) in a mobile browser
- Documentation: [https://dev.umodoc.com/products/en/mobile](https://dev.umodoc.com/products/en/mobile)

## Screenshots

![umo editor](https://s2.umodoc.com/images/umo-editor1-en@2x.png)

![umo editor](https://s2.umodoc.com/images/umo-editor2-en@2x.png)

![umo editor](https://s2.umodoc.com/images/umo-editor3-en@2x.png)

## Online Experience

Visit [Playground](https://editor.umodoc.com/en/demo?pane=hide) to try Umo Editor.

## Example Project

To help you get started quickly, we provide a demo project: https://github.com/umodoc/demo. You can view and run Umo Editor sample code in this project.

You can also preview and run it online with StackBlitz, CodeSandbox, or Github Pages:

- View and run on [StackBlitz](https://stackblitz.com/~/github.com/umodoc/demo?file=src/app.vue)
- View and run on [CodeSandbox](https://codesandbox.io/p/github/umodoc/demo/main?import=true)
- View and run on [Github Pages](https://umodoc.github.io/demo/)

## Documentation

Please visit [Documentation](https://dev.umodoc.com/products/en/editor) for detailed instructions.

## Design Philosophy

Umo Editor aims to simplify document editing in web applications by providing Microsoft Word-like powerful editing capabilities and pagination mode while maintaining the convenience of web applications. Whether for government and enterprise information management systems, academic research writing, team document collaboration, knowledge base management, or personal note organization, Umo Editor is your reliable assistant.

## Open Source Advantages

- **Free to Use**: Umo Editor is free for all developers under the [MIT License](https://github.com/umo-editor/umo-editor/blob/main/LICENSE), with no copyright concerns.
- **Continuous Updates**: Umo Editor is continuously iterated to optimize features and enhance user experience.
- **Custom Development**: Open source allows developers to customize Umo Editor to meet project-specific needs.

## Key Features

- Support for Intranet Deployment
- Zero configuration, ready to use
- Pagination mode similar to Microsoft Word
- Lightweight
- Full WYSIWYG editing
- Rich text editing
- Markdown syntax support
- Integrated practical tools
- Presentation mode
- Document export and sharing
- Page settings
- Print and print preview support
- Custom extensions support
- Shortcut key support
- Theme customization
- Multilingual settings
- Dark mode
- Support for Web layout
- Standalone document preview component [Umo Viewer](https://github.com/umodoc/viewer)

For more details, see [Features](https://dev.umodoc.com/products/en/editor/features).

## Browser Support

| Browser                | Version | Support |
| ---------------------- | ------- | :-----: |
| Google Chrome          | Latest  |   ✅    |
| Firefox                | Latest  |   ✅    |
| Safari                 | Latest  |   ✅    |
| Microsoft Edge         | Latest  |   ✅    |
| Internet Explorer (IE) | All     |   ❌    |

## Environment Support

- **Node.js** (>=v18.x)
- **Vue** (>=v3.x)
- **Tiptap** (>=v3.x)

## Join the Community

We encourage users to join the Umo Editor open-source community and participate in the development and improvement of the product. Whether it's submitting bug reports, feature requests, or code contributions, your involvement is invaluable to our community.

Submit issues or suggestions via [GitHub Discussions](https://github.com/umodoc/editor/discussions).

Report bugs via [GitHub Issues](https://github.com/umodoc/editor/issues).

## Contribute Code

The development of Umo Editor relies on community support. Below is a list of contributors who have contributed code to Umo Editor. We thank them for their efforts:

- [Umo Team](https://github.com/umodoc): 👨‍💻 Core developers
- [china-wangxu](https://github.com/china-wangxu): 💪🏻 Added many important features
- [Cassielxd](https://github.com/Cassielxd): 💪🏻 Added many important features
- [Na'aman Hirschfeld](https://github.com/Goldziher): 🛠️ Contributed code
- [SevenDreamYang](https://github.com/SevenDreamYang):🛠️ Contributed code
- [ChenErik](https://github.com/ChenErik): 🛠️ Contributed code
- [SerRashin](https://github.com/SerRashin): 🛠️ Added Russian language support
- [Sunny Wisozk](https://github.com/SunnyWisozk): 🛠️ Contributed code
- [Sherman Xu](https://github.com/xuzhenjun130): 🛠️ Contributed code
- [vace](https://github.com/vace)：🛠️ Contributed code
- [Mikasa33](https://github.com/Mikasa33)：🛠️ Contributed code
- [ohmua](https://github.com/ohmua)：🛠️ Contributed code
- [nishizbdjy](https://github.com/nishizbdjy): 🛠️ Completed file translations and fixed the file size warning ([#458](https://github.com/umodoc/editor/pull/458))
- [nushagakosmiumallium-beep](https://github.com/nushagakosmiumallium-beep): 🛠️ Improved pasting large Word documents and preserved images during import and export ([#460](https://github.com/umodoc/editor/pull/460))
- [yuluqqvip](https://github.com/yuluqqvip): 🛠️ Corrected the canvas stacking order so it no longer blocks drag handles ([#462](https://github.com/umodoc/editor/pull/462))

We welcome all forms of contributions, including but not limited to submitting bug reports, feature requests, and code contributions.

## Contact Us

If you have any questions or suggestions, please contact us through the following channels. Before doing so, we recommend reading this documentation thoroughly to understand how to use Umo Editor.

- Feedback: [GitHub Issues](https://github.com/umodoc/editor/issues)
- Community: [GitHub Discussions](https://github.com/umodoc/editor/discussions)
- Email: [contact@umodoc.com](mailto:contact@umodoc.com)

## Technical Exchange

- Discord：[Umo Editor](https://discord.gg/k8GjuBBhXD)

## Support Us

If you find Umo Editor useful, please consider supporting us in the following ways:

- ⭐ Star the [Umo Editor repository](https://github.com/umodoc/editor) to show your support.
- 🔗 If you use Umo Editor in your project, add a link to https://github.com/umodoc/editor.

## Other Products

- [Umo Office](https://umodoc.com): An embeddable office suite for business systems with on-premises deployment support, covering ten office apps (Word, Excel, PPT, PDF, Mind, Draw, Canvas, Markdown, Pix, and Survey) and a multi-format document viewer, with optional real-time collaboration, format conversion, and AI capabilities.
- [Umo Editor](https://dev.umodoc.com/products/en/editor): A localized open-source document editor based on Vue3 and Tiptap3.
- [Umo Viewer](https://dev.umodoc.com/products/en/viewer): An open-source, lightweight document viewer for Umo Editor.
- [Umo Editor Mobile](https://mobile.editor.umodoc.com/): A mobile document editor for enterprise business scenarios, designed for standalone integration as well as collaboration with Umo Editor and Umo Editor Next.
- [Umo Editor Next](https://dev.umodoc.com/products/en/next): The enterprise edition of Umo Editor, built for teams that need more than a rich-text editor. It extends the core editing experience with a more complete foundation for real business workflows, making it a better fit for products that need to bring document capabilities into complex enterprise scenarios.
- [Umo Editor Server](https://dev.umodoc.com/products/en/server): A companion server-side software developed to extend Umo Editor capabilities such as multi-user collaborative editing, document annotations, and document import/export.

## Open Source License

Umo Editor is licensed under the [MIT License](https://github.com/umodoc/editor/raw/main/LICENSE). You are free to use, modify, and distribute this software, but this does **not** mean you are allowed to remove the copyright information at will. Please retain the Umo Editor copyright notice and the link displayed in the interface. Removal of these will be considered an infringement. We encourage you to support open-source projects.

If you do not wish to retain the copyright information, please contact us or consider purchasing the commercial version: [Umo Editor Next](https://dev.umodoc.com/products/en/next).

This documentation is published under the [CC BY-NC-SA 4.0 DEED License](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en).
