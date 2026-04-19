package com.smartcampus.catalogue.domain;

/**
 * Bookable resource kinds (IT3030 Module A — aligns with lecture halls, labs, meeting rooms, equipment).
 */
public enum ResourceType {
    /** Generic room / hall */
    ROOM,
    LECTURE_HALL,
    LAB,
    MEETING_ROOM,
    EQUIPMENT
}
