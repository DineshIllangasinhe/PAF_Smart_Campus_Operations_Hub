package com.smartcampus.modules.ticketing.persistence;

import com.smartcampus.modules.ticketing.domain.Ticket;
import com.smartcampus.modules.ticketing.domain.TicketStatus;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface TicketRepository extends MongoRepository<Ticket, String> {
    List<Ticket> findByCreatedByUserId(String createdByUserId);

    List<Ticket> findByStatus(TicketStatus status);
}
