# Poster Maker

A professional drag-and-drop poster maker application built with React that allows users to create beautiful A2 size posters with text and image elements.

## 🚀 Features

- **Drag & Drop Interface**: Intuitive drag-and-drop editing for text and image elements
- **A2 Size Export**: Export posters at full A2 resolution (4960×7016px) as PNG
- **Text Editing**: Rich text editing with multiple fonts, sizes, colors, and weights
- **Image Support**: Upload and manipulate images with resize and positioning
- **Professional UI**: Clean, modern interface with responsive design
- **Real-time Preview**: See your poster design in real-time while editing

## 🛠️ Technologies Used

- **React 18**: Modern functional components with hooks
- **react-rnd**: Smooth drag and resize functionality
- **html2canvas**: High-quality PNG export
- **CSS3**: Modern styling with responsive design
- **Google Fonts**: Professional typography options

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/Pswaikar1742/Poster-maker.git
cd Poster-maker
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to `http://localhost:3000`

## 🎯 How to Use

1. **Add Text**: Click "Add Text" to create a new text element
2. **Add Images**: Click "Add Image" to upload and add image elements
3. **Edit Elements**: 
   - Click to select elements
   - Drag to move elements around the canvas
   - Drag corners to resize elements
   - Double-click text to edit content quickly
4. **Customize**: Use the properties panel to modify fonts, colors, sizes, and positions
5. **Export**: Click "Export A2 PNG" to download your poster at full resolution

## 📐 Canvas Specifications

- **Display Size**: Scaled to fit screen (496×701px)
- **Export Size**: Full A2 resolution (4960×7016px)
- **DPI Equivalent**: 300 DPI for print quality
- **Format**: PNG with transparent background support

## 🎨 Design Features

- **Typography**: 7 professional font families (Inter, Roboto, Open Sans, Arial, Helvetica, Times New Roman, Georgia)
- **Colors**: Full color picker for unlimited color options
- **Positioning**: Precise numeric controls for exact placement
- **Responsive**: Works on desktop and tablet devices

## 🏗️ Project Structure

```
src/
├── App.js                 # Main application component
├── App.css               # Global styles
├── index.js              # React entry point
└── components/
    ├── Canvas.js         # Main canvas component
    ├── Toolbar.js        # Tools and controls
    ├── TextElement.js    # Draggable text component
    ├── ImageElement.js   # Draggable image component
    └── ElementEditor.js  # Properties editing panel
```

## 🚀 Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- React team for the amazing framework
- react-rnd library for drag and drop functionality
- html2canvas for export capabilities
- Google Fonts for typography options

## 📞 Support

If you have any questions or need help, please open an issue on GitHub.

---

**Made with ❤️ for creating beautiful posters**
