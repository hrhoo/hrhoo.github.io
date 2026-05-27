---
layout: page
title: Just Purchased a Farm But...
description: PlayDate Development with C - 2026
img: assets/img/projects/JPFB/cover.png
importance: 1
category: Completed
---

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/projects/JPFB/card.png" title="banner image" class="img-fluid rounded z-depth-1" %}
    </div>
</div>

## Project Overview

Just Purchased a Farm But... (JPFB) is a game developed for the [PlayDate](https://play.date/) console using the C programming language. When it comes to programming, this game features camera projections and flocking algorithms, which are essential for creating a dynamic and immersive gaming experience. This project was a test of my ability to create a 3D like game experience on a limited hardware platform, and it was a great learning experience in terms of both programming and project management.

## Game Features

- **Camera Projections**: The game utilizes camera projections to create a 3D-like experience on the PlayDate's 2D screen. This technique allows for a more immersive and visually appealing game environment.

- **Flocking Algorithms**: The game features [flocking algorithms](https://www.red3d.com/cwr/boids/) to simulate the behavior of groups of animals, such as birds or fish. This adds a layer of realism and complexity to the game, making it more engaging for players.

<div class="my-4">
    <div class="row mt-10">
    <div class="col-sm-6 mt-3 mt-md-0">
        <video class="img-fluid rounded z-depth-1" controls muted loop>
            <source src="/assets/video/projects/JPFB/flock.mp4" type="video/mp4">
        </video>
    </div>
    <div class="col-sm-6 mt-3 mt-md-0">
        <video class="img-fluid rounded z-depth-1" controls muted loop>
            <source src="/assets/video/projects/JPFB/gamelogic.mp4" type="video/mp4">
        </video>
    </div>
    <div class="col-12">
        <div class="caption mt-2 text-center">
            Left: Flocking behavior; Right: Game Logic
        </div>
    </div>
    </div>
</div>

<div class="row mt-6">
    <div class="col-sm mt-3 mt-md-0">
        <ul class="nav nav-tabs" id="myTab" role="tablist">
            <li class="nav-item" role="rationale">
                <button class="nav-link active" id="documentation-tab" data-bs-toggle="tab" data-bs-target="#documentation" type="button" role="tab" aria-controls="documentation" aria-selected="true">Rationale</button>
            </li>
        </ul>
        <div class="tab-content" id="myTabContent">
            <div class="tab-pane fade show active" id="documentation" role="tabpanel" aria-labelledby="documentation-tab">
                <div class="ratio ratio-16x9">
                    <iframe 
                        src="/assets/pdf/projects/JPFB/rationale.pdf#toolbar=0" 
                        width="100%" 
                        height="500px" 
                        frameborder="0" 
                        scrolling="no">
                    </iframe>
                </div>
                <div class="caption">
                    Just Purchased a Farm But... - Rationale
                </div>
            </div>
        </div>
    </div>
</div>
