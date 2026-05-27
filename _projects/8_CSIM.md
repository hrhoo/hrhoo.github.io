---
layout: page
title: Crowd Simulation (CSIM)
description: Exploring GPU-accelerated crowd simulation using Position-Based Dynamics (PBD) and a novel density-driven Level-of-Detail (LOD) system - 2026
img:
importance: 0
category: Completed
---

## Project Overview

Crowd Simulation (CSIM) is a project focused on developing a GPU-accelerated crowd simulation system using Position-Based Dynamics (PBD) and a novel density-driven Level-of-Detail (LOD) system. I explored various techniques to optimize the simulation of large crowds, including spatial partitioning and parallel processing on the GPU. The project aimed to explore different approaches, including force-based method and position-based method, to create a scalable and efficient crowd simulation system.

Check the repo [here](https://github.com/tjong03/Csim-prj-2026)

### My Contributions

#### Programming

- Built a force-based solver.
- Built multithreaded CPU versions of both the force-based and position-based solvers.
- Built a GPU-accelerated versions of both solvers using compute shaders for large-scale, real-time crowd simulation.

<div class="row mt-6">
    <div class="col-sm mt-3 mt-md-0">
        <ul class="nav nav-tabs" id="myTab" role="tablist">
            <li class="nav-item" role="rationale">
                <button class="nav-link active" id="documentation-tab" data-bs-toggle="tab" data-bs-target="#documentation" type="button" role="tab" aria-controls="documentation" aria-selected="true">Project Report</button>
            </li>
        </ul>
        <div class="tab-content" id="myTabContent">
            <div class="tab-pane fade show active" id="documentation" role="tabpanel" aria-labelledby="documentation-tab">
                <div class="ratio ratio-16x9">
                    <iframe 
                        src="/assets/pdf/projects/CSIM/report.pdf#toolbar=0" 
                        width="100%" 
                        height="500px" 
                        frameborder="0" 
                        scrolling="no">
                    </iframe>
                </div>
                <div class="caption">
                    CSIM - Project Report
                </div>
            </div>
        </div>
    </div>
</div>
