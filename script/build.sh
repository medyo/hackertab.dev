#!/bin/bash

build() {
    echo 'Building Hackertab...'
    tsc
    vite build "$@"
}

build "$@"
