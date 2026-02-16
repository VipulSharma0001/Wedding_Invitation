# 💕 Varsha ❤️ Abhay Wedding Website

A beautiful, responsive wedding invitation website built with HTML, CSS, and JavaScript. Perfect for modern couples looking to share their wedding details digitally.

## ✨ Features

- 📱 **Mobile-First Responsive Design** - Perfect display on phones, tablets, and desktops
- 🎠 **Infinite Image Carousel** - Auto-scrolling photo gallery with smooth transitions
- ⏱️ **Live Countdown Timer** - Days, hours, minutes, and seconds to the wedding
- 💍 **Clean & Elegant UI** - Hindi and English text support
- 🎨 **Customizable Colors & Fonts** - Easy to modify for your own wedding
- ⚡ **Fast Loading** - Optimized assets and minimal dependencies

## 🔧 Tech Stack

- **HTML5** - Semantic markup
- **CSS3** - Responsive design with mobile-first approach, media queries, CSS animations
- **JavaScript (Vanilla)** - No frameworks, lightweight carousel and countdown logic
- **GitHub Pages** - Free hosting and deployment

## 📂 Project Structure

```
web-starter/
├── index.html          # Main HTML file
├── styles.css          # Responsive CSS
├── script.js           # Carousel & countdown logic
├── assets/
│   ├── images/         # Wedding photos (4 images)
│   └── README.md       # Assets guide
├── .gitignore          # Git ignore rules
└── README.md           # This file
```

## 🚀 Quick Start

### Local Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/YourUsername/web-starter.git
   cd web-starter
   ```

2. **Open in browser**
   - Double-click `index.html`, or
   - Use a local server: `python -m http.server 8000` (Python 3)
   - Then open `http://localhost:8000`

### Deployment

This site is deployed on **GitHub Pages** and live at:
- 🌐 **[Live Website](https://yourusername.github.io/web-starter)**

## 📝 Customization Guide

### Change Wedding Date
Edit `script.js` line with the wedding date:
```javascript
const weddingDate = new Date('Feb 24, 2026 00:00:00').getTime();
```

### Update Photos
Place 4 images in `assets/images/` folder and update file paths in `index.html`:
```html
<img src="assets/images/photo1.jpg" alt="Photo 1">
<img src="assets/images/photo2.jpg" alt="Photo 2">
<img src="assets/images/photo3.jpg" alt="Photo 3">
<img src="assets/images/photo4.jpg" alt="Photo 4">
```

### Edit Text Content
Open `index.html` and modify:
- Header text (names, date)
- Event details (हल्दी / मेहंदी, शुभ विवाह, भोज / विदाई)
- Bride and groom details
- Venue information
- RSVP button text

### Customize Colors
Edit `styles.css` variables or specific color values:
- Primary color (burgundy): `#7a0000`
- Accent (gold): `#b8860b`
- Background gradient: `linear-gradient(135deg, #f8e8d0, #fff5e6)`

## 📱 Mobile Optimization

The site is fully responsive with breakpoints for:
- **Mobile (≤480px)** - Full-width layout, large touch targets
- **Tablet (768px)** - Balanced padding and text sizes
- **Desktop (1024px+)** - Optimized spacing and typography

Test on mobile: Open the live link and rotate your phone to see responsive adjustments.

## 🔄 How the Carousel Works

- **Auto-rotates** every 3 seconds
- **Infinite loop** - seamlessly wraps around
- **Smooth transitions** - 0.8s CSS transitions
- **Mobile-friendly** - touch and swipe compatible

## ⏰ Countdown Timer

- Updates every second
- Shows Days, Hours, Minutes, Seconds
- Displays "Wedding Day is Here ❤️" when countdown reaches zero

## 🛠️ Development

### Local Server (Recommended)

**Python 3:**
```bash
cd C:\Users\VipulSharma\Desktop\web-starter
python -m http.server 8000
```
Then open `http://localhost:8000`

**Node.js:**
```bash
npx http-server
```

## 📋 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 License

This project is open source. Feel free to fork and customize for your own wedding!

## 🤝 Contributing

Suggestions and improvements welcome! Feel free to:
1. Fork the repository
2. Create a new branch
3. Make your changes
4. Submit a pull request

## 📧 Support

For questions or issues, please create a GitHub issue in the repository.

---

**Made with ❤️ for weddings everywhere**
