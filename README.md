# Snake Game 🐍

A simple, responsive Snake Game built with HTML, CSS, and JavaScript. This classic game features smooth controls, score tracking, and a clean, modern UI.

![Snake Game Screenshot](https://via.placeholder.com/800x400?text=Snake+Game+Screenshot)

[![GitHub license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

## Features

- Responsive design that works on both desktop and mobile devices
- Keyboard controls (arrow keys or WASD) for desktop
- Touch controls with directional buttons for mobile devices
- Score tracking with high score persistence
- Multiple difficulty levels (Easy, Medium, Hard)
- Pause/resume functionality
- Visual effects for eating food and game over
- Realistic apple graphics and grass background
- Speed increases as the snake grows longer

## How to Play

1. Open `index.html` in your web browser
2. Click the "Start Game" button or press any arrow key to begin
3. Use arrow keys (or WASD) to control the snake's direction
4. Eat the red food to grow longer and earn points
5. Avoid colliding with your own tail
6. The game ends when the snake collides with itself
7. Try to achieve the highest score possible!

## Controls

### Desktop:
- Arrow Keys or WASD: Change direction
- Space: Pause/Resume game

### Mobile:
- Directional buttons: Control the snake's movement
- Pause button: Pause/Resume the game

## Installation

### Local Development

1. Clone the repository
   ```bash
   git clone https://github.com/yourusername/snake-game.git
   cd snake-game
   ```

2. Set up environment variables (if needed)
   ```bash
   cp .env.example .env
   # Edit .env with your credentials
   ```

3. Run the local server
   ```bash
   python server.py
   ```

4. Open your browser and navigate to `http://localhost:8080`

### Deployment

This game can be easily deployed to platforms like Vercel, Netlify, or GitHub Pages as it consists of static files only.

#### Vercel Deployment

1. Fork this repository
2. Import the project to Vercel
3. Deploy!

## Development

To modify or enhance the game:

1. Edit `index.html` for structure changes
2. Modify `style.css` for visual adjustments
3. Update `script.js` to change game mechanics

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

Please make sure to update tests as appropriate.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Classic Snake game for inspiration
- [Font Awesome](https://fontawesome.com/) for icons (if used)

---

Made with ❤️ by [Your Name](https://github.com/yourusername)

Enjoy playing the Snake Game!