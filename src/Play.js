class Play extends Phaser.Scene {
    constructor() {
        super('playScene')
    }

    init() {
        // useful variables
        this.SHOT_VELOCITY_X = 200
        this.SHOT_VELOCITY_Y_MIN = 700
        this.SHOT_VELOCITY_Y_MAX = 1100

        // FEATURE: Initialize stats variables
        this.shotCount = 0
        this.score = 0
    }

    preload() {
        this.load.path = './assets/img/'
        this.load.image('grass', 'grass.jpg')
        this.load.image('cup', 'cup.jpg')
        this.load.image('ball', 'ball.png')
        this.load.image('wall', 'wall.png')
        this.load.image('oneway', 'one_way_wall.png')
    }

    create() {
        // add background grass
        this.grass = this.add.image(0, 0, 'grass').setOrigin(0)
        this.statsText = this.add.text(20, 20, 'Shots: 0 | Score: 0 | Success: 0%', { 
            fontSize: '20px', 
            fill: '#000000',
            backgroundColor: '#ffffff' 
        })

        // add cup
        this.cup = this.physics.add.sprite(width / 2, height / 10, 'cup')
        this.cup.body.setCircle(this.cup.width / 4)
        this.cup.body.setOffset(this.cup.width / 4)
        this.cup.body.setImmovable(true)
        
        // add ball
        this.ball = this.physics.add.sprite(width / 2, height - height / 10, 'ball')
        this.ball.body.setCircle(this.ball.width / 2)
        this.ball.body.setCollideWorldBounds(true)
        this.ball.body.setBounce(0.5)
        this.ball.body.setDamping(true).setDrag(0.5)

        // add walls
        this.wallA = this.physics.add.sprite(0, height / 4, 'wall')
        this.wallA.setX(Phaser.Math.Between(0 + this.wallA.width / 2, width - this.wallA.width / 2))
        this.wallA.body.setImmovable(true)
        this.wallA.body.velocity.x = 150 

        let wallB = this.physics.add.sprite(0, height / 2, 'wall')
        wallB.setX(Phaser.Math.Between(0 + wallB.width /2, width - wallB.width / 2))
        wallB.body.setImmovable(true)

        this.walls = this.add.group([this.wallA, wallB])

        // add one-way
        this.oneWay = this.physics.add.sprite(width / 2, height / 4 * 3, 'oneway')
        this.oneWay.setX(Phaser.Math.Between(0 + this.oneWay.width / 2, width - this.oneWay.width / 2))
        this.oneWay.body.setImmovable(true)
        this.oneWay.body.checkCollision.down = false
        

        // add pointer input
        this.input.on('pointerdown', (pointer) => {
            this.shotCount++
            this.updateStats()
            let xAxis = pointer.x - this.ball.x
            this.ball.body.setVelocityX(xAxis * 2)
            let shotDirectionY = pointer.y <= this.ball.y ? 1: -1
            this.ball.body.setVelocityY(Phaser.Math.Between(this.SHOT_VELOCITY_Y_MIN, this.SHOT_VELOCITY_Y_MAX) * shotDirectionY) 
        })

        // cup/ball collision
        this.physics.add.collider(this.ball, this.cup, (ball, cup) => {
            
            ball.setPosition(width / 2, height - height / 10)
            ball.body.setVelocity(0, 0)
            this.score++
            this.updateStats()
        })
        

        // ball/wall collision
        this.physics.add.collider(this.ball, this.walls)

        // ball/one-way collision
        this.physics.add.collider(this.ball, this.oneWay)
    }

    updateStats() {
        let percent = this.shotCount > 0 ? (this.score / this.shotCount * 100).toFixed(0) : 0
        this.statsText.setText(`Shots: ${this.shotCount} | Score: ${this.score} | Success: ${percent}%`)
    }

    update() {
        
        if (this.wallA.x >= width - this.wallA.width / 2) {
            this.wallA.body.velocity.x = -150 
        } else if (this.wallA.x <= 0 + this.wallA.width / 2) {
            this.wallA.body.velocity.x = 150  
        }
    }
}
/*
CODE CHALLENGE
Try to implement at least 3/4 of the following features during the remainder of class (hint: each takes roughly 15 or fewer lines of code to implement):
[ ] Add ball reset logic on successful shot
[ ] Improve shot logic by making pointer’s relative x-position shoot the ball in correct x-direction
[ ] Make one obstacle move left/right and bounce against screen edges
[ ] Create and display shot counter, score, and successful shot percentage
*/