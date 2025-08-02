# Tic-Tac-Toe Game

A modern, responsive Tic-Tac-Toe game for two players built with HTML, CSS, and JavaScript.

## Features

### Game Mechanics
- **Two Player Game**: Alternating turns between Player X and Player O
- **Win Detection**: Automatic detection of winning combinations
- **Draw Detection**: Recognizes when the game ends in a draw
- **Score Tracking**: Keeps track of wins for both players
- **Game Restart**: Start a new game while preserving scores

### Visual Features
- **Modern Design**: Professional dark theme with gradient backgrounds
- **Smooth Animations**: Hover effects and winning cell highlights
- **Responsive Layout**: Works perfectly on desktop and mobile devices
- **Color-coded Players**: X (red) and O (blue) with distinct styling
- **Winning Animation**: Winning cells pulse with green highlight

### User Interface
- **Status Display**: Shows current player's turn or game result
- **Score Board**: Displays wins for both players
- **Restart Button**: Easy game reset functionality
- **Game Instructions**: Built-in help section

## How to Play

### Basic Rules
1. **Objective**: Get three of your marks (X or O) in a row
2. **Turns**: Players take turns placing their marks
3. **Winning**: First player to get 3 in a row (horizontally, vertically, or diagonally) wins
4. **Draw**: If all cells are filled without a winner, the game is a draw

### Controls

#### Mouse/Touch
- **Click any cell**: Place your mark
- **Click "Restart Game"**: Start a new game

#### Keyboard
- **Numbers 1-9**: Place mark in corresponding cell (1-9 grid layout)
- **R key**: Restart game
- **Space bar**: Restart game

### Cell Layout
```
1 | 2 | 3
---------
4 | 5 | 6
---------
7 | 8 | 9
```

## File Structure

```
tic-tac-toe/
├── index.html      # Main HTML structure
├── styles.css      # Modern CSS styling
├── script.js       # Game logic and functionality
└── README.md       # This documentation
```

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Features in Detail

### Game Logic
- **Turn Management**: Automatic player switching
- **Win Detection**: Checks all 8 possible winning combinations
- **State Management**: Prevents moves after game ends
- **Score Persistence**: Scores remain until page refresh

### Visual Enhancements
- **Hover Effects**: Cells lift and glow on hover
- **Winning Highlight**: Winning combination cells turn green and pulse
- **Smooth Transitions**: All interactions have smooth animations
- **Professional Typography**: Inter font for clean, modern text

### Accessibility
- **Keyboard Navigation**: Full keyboard support
- **Focus Indicators**: Clear focus states for accessibility
- **Screen Reader Friendly**: Proper semantic HTML structure
- **High Contrast**: Good color contrast for visibility

## Getting Started

1. Open `index.html` in your web browser
2. Start playing immediately!
3. Use mouse clicks or keyboard numbers 1-9 to place marks
4. Press R or Space to restart when needed

The game is ready to play immediately - no installation or setup required. 