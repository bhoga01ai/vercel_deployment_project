// Snake Game JavaScript

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const gameBoard = document.getElementById('game-board');
    const ctx = gameBoard.getContext('2d');
    const scoreElement = document.getElementById('score');
    const highScoreElement = document.getElementById('high-score');
    const startBtn = document.getElementById('start-btn');
    const resetBtn = document.getElementById('reset-btn');
    const gameOverElement = document.getElementById('game-over');
    const restartBtn = document.getElementById('restart-btn');
    
    // Game settings
    const gridSize = 20;
    const tileCount = gameBoard.width / gridSize;
    let speed = 7;
    let difficulty = 'medium'; // Default difficulty
    
    // Difficulty settings
    const difficultySettings = {
        easy: { initialSpeed: 5, speedIncrement: 0.3, maxSpeed: 10 },
        medium: { initialSpeed: 7, speedIncrement: 0.5, maxSpeed: 15 },
        hard: { initialSpeed: 10, speedIncrement: 0.7, maxSpeed: 20 }
    };
    
    // Game state
    let gameRunning = false;
    let isPaused = false;
    let lastTime = 0;
    let snake = [];
    let velocityX = 0;
    let velocityY = 0;
    let nextVelocityX = 0;
    let nextVelocityY = 0;
    let food = {};
    let score = 0;
    
    // Initialize game
    function initGame() {
        // Reset game state
        snake = [{ x: 10, y: 10 }];
        velocityX = 0;
        velocityY = 0;
        nextVelocityX = 0;
        nextVelocityY = 0;
        score = 0;
        scoreElement.textContent = score;
        gameOverElement.classList.add('hidden');
        
        // Set speed based on difficulty
        speed = difficultySettings[difficulty].initialSpeed;
        
        // Display high score
        const highScore = localStorage.getItem('snakeHighScore') || 0;
        highScoreElement.textContent = highScore;
        
        // Generate initial food
        generateFood();
        
        // Draw initial state
        drawGame();
        
        // Ensure the canvas is visible and properly rendered
        gameBoard.style.display = 'block';
        gameBoard.style.opacity = '1';
    }
    
    // Main game loop
    function gameLoop(timestamp) {
        if (!gameRunning) return;
        if (isPaused) {
            requestAnimationFrame(gameLoop);
            return;
        }
        
        // Calculate delta time for consistent movement
        const deltaTime = timestamp - lastTime;
        
        // Only update at the desired frame rate
        if (deltaTime > 1000 / speed) {
            lastTime = timestamp;
            updateGame();
            drawGame();
        }
        
        requestAnimationFrame(gameLoop);
    }
    
    // Update game state
    function updateGame() {
        // Update velocity based on next velocity
        velocityX = nextVelocityX;
        velocityY = nextVelocityY;
        
        // Move snake
        if (velocityX !== 0 || velocityY !== 0) {
            // Add new head
            const head = { x: snake[0].x + velocityX, y: snake[0].y + velocityY };
            
            // Check for collisions
            if (checkCollision(head)) {
                endGame();
                return;
            }
            
            // Add new head to snake
            snake.unshift(head);
            
            // Check if snake ate food
            checkFoodCollision();
            
            // Remove tail if snake didn't eat food
            if (head.x !== food.x || head.y !== food.y) {
                snake.pop();
            }
        }
    }
    
    // Check if snake ate food
    function checkFoodCollision() {
        const head = snake[0];
        if (head.x === food.x && head.y === food.y) {
            // Increase score
            score++;
            scoreElement.textContent = score;
            
            // Update high score if needed
            updateHighScore();
            
            // Add new segment to snake (it will appear on next move)
            // Don't need to add a segment here as the snake naturally grows when we don't remove the tail
            
            // Generate new food
            generateFood();
            
            // Increase speed based on difficulty
            const settings = difficultySettings[difficulty];
            if (speed < settings.maxSpeed && snake.length % 3 === 0) {
                speed += settings.speedIncrement;
            }
            
            // Visual effect for eating food
            createEatingEffect(head.x * gridSize + gridSize / 2, head.y * gridSize + gridSize / 2);
        }
    }
    
    // Create visual effect when eating food
    function createEatingEffect(x, y) {
        // Create particles
        for (let i = 0; i < 8; i++) {
            const particle = document.createElement('div');
            particle.className = 'food-particle';
            particle.style.left = `${x}px`;
            particle.style.top = `${y}px`;
            
            // Random direction
            const angle = Math.random() * Math.PI * 2;
            const speed = 2 + Math.random() * 3;
            const dx = Math.cos(angle) * speed;
            const dy = Math.sin(angle) * speed;
            
            // Random color (red/green for apple)
            const colors = ['#e74c3c', '#c0392b', '#27ae60', '#2ecc71'];
            particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            
            document.querySelector('.game-container').appendChild(particle);
            
            // Animate and remove
            let posX = x;
            let posY = y;
            let opacity = 1;
            let size = 5 + Math.random() * 5;
            
            const animate = () => {
                posX += dx;
                posY += dy;
                opacity -= 0.05;
                size -= 0.1;
                
                particle.style.left = `${posX}px`;
                particle.style.top = `${posY}px`;
                particle.style.opacity = opacity;
                particle.style.width = `${size}px`;
                particle.style.height = `${size}px`;
                
                if (opacity > 0 && size > 0) {
                    requestAnimationFrame(animate);
                } else {
                    particle.remove();
                }
            };
            
            requestAnimationFrame(animate);
        }
    }
    
    // Check for collisions
    function checkCollision(head) {
        // Check wall collision
        if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount) {
            return true;
        }
        
        // Check self collision (skip the head itself)
        for (let i = 1; i < snake.length; i++) {
            if (head.x === snake[i].x && head.y === snake[i].y) {
                return true;
            }
        }
        
        return false;
    }
    
    // Generate food at random position
    function generateFood() {
        // Generate random position
        let newFood;
        let onSnake;
        
        do {
            newFood = {
                x: Math.floor(Math.random() * tileCount),
                y: Math.floor(Math.random() * tileCount)
            };
            
            // Check if food is on snake
            onSnake = false;
            for (let i = 0; i < snake.length; i++) {
                if (newFood.x === snake[i].x && newFood.y === snake[i].y) {
                    onSnake = true;
                    break;
                }
            }
        } while (onSnake);
        
        food = newFood;
    }
    
    // Draw game
    function drawGame() {
        // Clear canvas
        ctx.clearRect(0, 0, gameBoard.width, gameBoard.height);
        
        // Draw grid
        drawGrid();
        
        // Draw snake
        drawSnake();
        
        // Draw food
        drawApple();
        
        // Draw pause indicator if game is paused
        if (isPaused && gameRunning) {
            drawPauseIndicator();
        }
    }
    
    // Draw grid
    function drawGrid() {
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.1)';
        ctx.lineWidth = 1;
        
        // Draw vertical lines
        for (let x = 0; x <= gameBoard.width; x += gridSize) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, gameBoard.height);
            ctx.stroke();
        }
        
        // Draw horizontal lines
        for (let y = 0; y <= gameBoard.height; y += gridSize) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(gameBoard.width, y);
            ctx.stroke();
        }
    }
    
    // Draw snake
    function drawSnake() {
        // Draw each segment
        for (let i = 0; i < snake.length; i++) {
            // Different color for head
            if (i === 0) {
                ctx.fillStyle = '#1565C0'; // Darker blue for head
            } else {
                ctx.fillStyle = '#2196F3'; // Blue for body
            }
            
            // Draw segment
            ctx.fillRect(snake[i].x * gridSize, snake[i].y * gridSize, gridSize, gridSize);
            
            // Draw eyes on head
            if (i === 0) {
                drawSnakeEyes(snake[i].x, snake[i].y);
            }
        }
    }
    
    // Draw snake eyes
    function drawSnakeEyes(x, y) {
        const eyeSize = gridSize / 5;
        const eyeOffset = gridSize / 3;
        
        ctx.fillStyle = 'white';
        
        // Position eyes based on direction
        if (velocityX === 1) { // Right
            // Right eye
            ctx.beginPath();
            ctx.arc(x * gridSize + gridSize - eyeOffset, y * gridSize + eyeOffset, eyeSize, 0, Math.PI * 2);
            ctx.fill();
            
            // Left eye
            ctx.beginPath();
            ctx.arc(x * gridSize + gridSize - eyeOffset, y * gridSize + gridSize - eyeOffset, eyeSize, 0, Math.PI * 2);
            ctx.fill();
            
            // Pupils
            ctx.fillStyle = 'black';
            ctx.beginPath();
            ctx.arc(x * gridSize + gridSize - eyeOffset + eyeSize/2, y * gridSize + eyeOffset, eyeSize/2, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.beginPath();
            ctx.arc(x * gridSize + gridSize - eyeOffset + eyeSize/2, y * gridSize + gridSize - eyeOffset, eyeSize/2, 0, Math.PI * 2);
            ctx.fill();
        } else if (velocityX === -1) { // Left
            // Right eye
            ctx.beginPath();
            ctx.arc(x * gridSize + eyeOffset, y * gridSize + eyeOffset, eyeSize, 0, Math.PI * 2);
            ctx.fill();
            
            // Left eye
            ctx.beginPath();
            ctx.arc(x * gridSize + eyeOffset, y * gridSize + gridSize - eyeOffset, eyeSize, 0, Math.PI * 2);
            ctx.fill();
            
            // Pupils
            ctx.fillStyle = 'black';
            ctx.beginPath();
            ctx.arc(x * gridSize + eyeOffset - eyeSize/2, y * gridSize + eyeOffset, eyeSize/2, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.beginPath();
            ctx.arc(x * gridSize + eyeOffset - eyeSize/2, y * gridSize + gridSize - eyeOffset, eyeSize/2, 0, Math.PI * 2);
            ctx.fill();
        } else if (velocityY === 1) { // Down
            // Right eye
            ctx.beginPath();
            ctx.arc(x * gridSize + eyeOffset, y * gridSize + gridSize - eyeOffset, eyeSize, 0, Math.PI * 2);
            ctx.fill();
            
            // Left eye
            ctx.beginPath();
            ctx.arc(x * gridSize + gridSize - eyeOffset, y * gridSize + gridSize - eyeOffset, eyeSize, 0, Math.PI * 2);
            ctx.fill();
            
            // Pupils
            ctx.fillStyle = 'black';
            ctx.beginPath();
            ctx.arc(x * gridSize + eyeOffset, y * gridSize + gridSize - eyeOffset + eyeSize/2, eyeSize/2, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.beginPath();
            ctx.arc(x * gridSize + gridSize - eyeOffset, y * gridSize + gridSize - eyeOffset + eyeSize/2, eyeSize/2, 0, Math.PI * 2);
            ctx.fill();
        } else { // Up or default
            // Right eye
            ctx.beginPath();
            ctx.arc(x * gridSize + eyeOffset, y * gridSize + eyeOffset, eyeSize, 0, Math.PI * 2);
            ctx.fill();
            
            // Left eye
            ctx.beginPath();
            ctx.arc(x * gridSize + gridSize - eyeOffset, y * gridSize + eyeOffset, eyeSize, 0, Math.PI * 2);
            ctx.fill();
            
            // Pupils
            ctx.fillStyle = 'black';
            ctx.beginPath();
            ctx.arc(x * gridSize + eyeOffset, y * gridSize + eyeOffset - eyeSize/2, eyeSize/2, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.beginPath();
            ctx.arc(x * gridSize + gridSize - eyeOffset, y * gridSize + eyeOffset - eyeSize/2, eyeSize/2, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    // Draw apple
    function drawApple() {
        const x = food.x * gridSize;
        const y = food.y * gridSize;
        const radius = gridSize / 2;
        
        // Apple body (red circle)
        ctx.fillStyle = '#e74c3c';
        ctx.beginPath();
        ctx.arc(x + radius, y + radius, radius, 0, Math.PI * 2);
        ctx.fill();
        
        // Stem
        ctx.fillStyle = '#795548';
        ctx.fillRect(x + radius - 1, y, 2, 5);
        
        // Leaf
        ctx.fillStyle = '#2ecc71';
        ctx.beginPath();
        ctx.ellipse(x + radius + 3, y + 3, 4, 2, Math.PI / 4, 0, Math.PI * 2);
        ctx.fill();
        
        // Highlight
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.beginPath();
        ctx.arc(x + radius - 2, y + radius - 2, radius / 3, 0, Math.PI * 2);
        ctx.fill();
    }
    
    // Draw pause indicator
    function drawPauseIndicator() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillRect(0, 0, gameBoard.width, gameBoard.height);
        
        ctx.fillStyle = 'white';
        ctx.font = '30px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('PAUSED', gameBoard.width / 2, gameBoard.height / 2);
    }
    
    // Update high score
    function updateHighScore() {
        const highScore = localStorage.getItem('snakeHighScore') || 0;
        if (score > highScore) {
            localStorage.setItem('snakeHighScore', score);
            highScoreElement.textContent = score;
        }
    }
    
    // End game
    function endGame() {
        gameRunning = false;
        isPaused = false;
        
        // Update final score display
        document.getElementById('final-score').textContent = score;
        
        // Check and update high score
        updateHighScore();
        
        // Visual effect for game over
        createGameOverEffect();
        
        // Show game over screen after a short delay to allow animation to complete
        setTimeout(() => {
            // Only show game over screen if game is still not running
            // This prevents issues if player quickly restarts
            if (!gameRunning) {
                gameOverElement.classList.remove('hidden');
            }
        }, 600);
    }
    
    // Create visual effect for game over
    function createGameOverEffect() {
        // Shake effect
        const gameBoard = document.getElementById('game-board');
        gameBoard.classList.add('shake');
        
        // Remove shake after animation completes
        setTimeout(() => {
            gameBoard.classList.remove('shake');
        }, 500);
    }
    
    // Start game
    function startGame() {
        if (!gameRunning) {
            gameRunning = true;
            lastTime = 0;
            // Make sure snake has initial position when starting a new game
            if (snake.length === 0) {
                initGame();
            }
            // Hide game over screen if it's visible
            if (!gameOverElement.classList.contains('hidden')) {
                gameOverElement.classList.add('hidden');
            }
            requestAnimationFrame(gameLoop);
        } else if (isPaused) {
            togglePause();
        }
    }
    
    // Reset game
    function resetGame() {
        // Reset game state variables
        gameRunning = false;
        isPaused = false;
        velocityX = 0;
        velocityY = 0;
        nextVelocityX = 0;
        nextVelocityY = 0;
        score = 0;
        scoreElement.textContent = score;
        
        // Hide game over screen if it's visible
        if (!gameOverElement.classList.contains('hidden')) {
            gameOverElement.classList.add('hidden');
        }
        
        // Clear the snake array to force re-initialization
        snake = [];
        
        // Initialize game with fresh state
        initGame();
    }
    
    // Toggle pause
    function togglePause() {
        isPaused = !isPaused;
        drawGame(); // Update display immediately
    }
    
    // Event listeners
    startBtn.addEventListener('click', () => {
        startGame();
    });
    
    resetBtn.addEventListener('click', () => {
        resetGame();
    });
    
    restartBtn.addEventListener('click', () => {
        // Hide game over screen
        gameOverElement.classList.add('hidden');
        
        // Reset and start game
        resetGame();
        // Force redraw the game board to show initial state
        drawGame();
        // Start the game immediately
        gameRunning = true;
        lastTime = 0;
        requestAnimationFrame(gameLoop);
    });
    
    // Difficulty selector
    const difficultySelector = document.getElementById('difficulty');
    difficultySelector.addEventListener('change', (e) => {
        difficulty = e.target.value;
        if (gameRunning) {
            // If game is running, update speed immediately
            speed = difficultySettings[difficulty].initialSpeed;
        }
    });
    
    // Pause button
    document.getElementById('pause-btn').addEventListener('click', () => {
        togglePause();
    });
    
    // Direction buttons for mobile
    document.getElementById('up-btn').addEventListener('click', () => {
        if (velocityY !== 1) { // Not going down
            nextVelocityX = 0;
            nextVelocityY = -1;
            
            // Start game if not running
            if (!gameRunning) {
                startGame();
            }
        }
    });
    
    document.getElementById('down-btn').addEventListener('click', () => {
        if (velocityY !== -1) { // Not going up
            nextVelocityX = 0;
            nextVelocityY = 1;
            
            // Start game if not running
            if (!gameRunning) {
                startGame();
            }
        }
    });
    
    document.getElementById('left-btn').addEventListener('click', () => {
        if (velocityX !== 1) { // Not going right
            nextVelocityX = -1;
            nextVelocityY = 0;
            
            // Start game if not running
            if (!gameRunning) {
                startGame();
            }
        }
    });
    
    document.getElementById('right-btn').addEventListener('click', () => {
        if (velocityX !== -1) { // Not going left
            nextVelocityX = 1;
            nextVelocityY = 0;
            
            // Start game if not running
            if (!gameRunning) {
                startGame();
            }
        }
    });
    
    // Keyboard controls
    document.addEventListener('keydown', (e) => {
        // Arrow keys
        if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
            if (velocityY !== 1) { // Not going down
                nextVelocityX = 0;
                nextVelocityY = -1;
                
                // Start game if not running
                if (!gameRunning) {
                    startGame();
                }
            }
        } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
            if (velocityY !== -1) { // Not going up
                nextVelocityX = 0;
                nextVelocityY = 1;
                
                // Start game if not running
                if (!gameRunning) {
                    startGame();
                }
            }
        } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
            if (velocityX !== 1) { // Not going right
                nextVelocityX = -1;
                nextVelocityY = 0;
                
                // Start game if not running
                if (!gameRunning) {
                    startGame();
                }
            }
        } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
            if (velocityX !== -1) { // Not going left
                nextVelocityX = 1;
                nextVelocityY = 0;
                
                // Start game if not running
                if (!gameRunning) {
                    startGame();
                }
            }
        } else if (e.key === ' ') { // Space bar for pause
            if (gameRunning) {
                togglePause();
            }
        }
    });
    
    // Initialize game
    initGame();
});