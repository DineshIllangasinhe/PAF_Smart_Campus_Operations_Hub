package com.smartcampus.modules.ticketing.service;

import com.smartcampus.modules.ticketing.domain.Ticket;
import com.smartcampus.modules.ticketing.domain.TicketComment;
import com.smartcampus.modules.ticketing.domain.TicketStatus;
import com.smartcampus.modules.ticketing.dto.TicketCommentDto;
import com.smartcampus.modules.ticketing.dto.TicketCreateDto;
import com.smartcampus.modules.ticketing.dto.TicketUpdateDto;

import java.util.List;

public interface TicketService {
    Ticket createTicket(TicketCreateDto dto);

    List<Ticket> getMyTickets(String userId);

    List<Ticket> getAllTickets(TicketStatus status);

    Ticket updateTicket(String ticketId, TicketUpdateDto dto);

    TicketComment addComment(String ticketId, TicketCommentDto dto);

    List<TicketComment> listComments(String ticketId);

    void deleteComment(String commentId, String requesterUserId);
}
