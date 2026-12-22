---
title: Crowd Simulation (CSIM)
aliases: [projects/8_csim]
created: 2026-05-26
modified: 2026-05-26
quartz-properties: false
tags: [gamedev, gpu]
keywords: [Unity, Compute Shaders, GPU Programming, Position-Based Dynamics, Level of Detail]
---

## Project Overview

Crowd Simulation (CSIM) is a project focused on developing a GPU-accelerated crowd simulation system using Position-Based Dynamics (PBD) and a novel density-driven Level-of-Detail (LOD) system. I explored various techniques to optimize the simulation of large crowds, including spatial partitioning and parallel processing on the GPU. The project aimed to explore different approaches, including force-based method and position-based method, to create a scalable and efficient crowd simulation system.

Check the repo [here](https://github.com/tjong03/Csim-prj-2026)

### My Contributions

#### Programming

* Built a force-based solver.
* Built multithreaded CPU versions of both the force-based and position-based solvers.
* Built a GPU-accelerated versions of both solvers using compute shaders for large-scale, real-time crowd simulation.

* Project Report

<iframe height="500px" src="/assets/pdf/projects/CSIM/report.pdf#toolbar=0" width="100%"> </iframe>

CSIM - Project Report
