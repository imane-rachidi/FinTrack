package com.fintrack.fintrack_backend.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter @Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Table(
        uniqueConstraints = {
                @UniqueConstraint(columnNames = {"month", "year", "category", "user_id"})
        }
)
public class Budget {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private int month;
    private int year;

    private String category;

    @Column(nullable = false)
    private Double limitAmount;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;
}