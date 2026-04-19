package com.smartcampus.modules.ticketing.service;

import com.smartcampus.common.exception.BusinessValidationException;
import com.smartcampus.modules.notification.domain.NotificationType;
import com.smartcampus.modules.notification.service.NotificationService;
import com.smartcampus.modules.ticketing.domain.Ticket;
import com.smartcampus.modules.ticketing.domain.TicketComment;
import com.smartcampus.modules.ticketing.domain.TicketStatus;
import com.smartcampus.modules.ticketing.dto.TicketCommentDto;
import com.smartcampus.modules.ticketing.dto.TicketCreateDto;
import com.smartcampus.modules.ticketing.dto.TicketUpdateDto;
import com.smartcampus.modules.ticketing.exception.TicketNotFoundException;
import com.smartcampus.modules.ticketing.persistence.TicketCommentRepository;
import com.smartcampus.modules.ticketing.persistence.TicketRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TicketServiceImpl implements TicketService {

    private final TicketRepository ticketRepository;
    private final TicketCommentRepository ticketCommentRepository;
    private final NotificationService notificationService;

    @Override
    public Ticket createTicket(TicketCreateDto dto) {
        if (dto.getAttachments() != null && dto.getAttachments().size() > 3) {
            throw new BusinessValidationException("Maximum 3 image attachments are allowed.");
        }
        Ticket ticket = Ticket.builder()
                .createdByUserId(dto.getCreatedByUserId())
                .resourceId(dto.getResourceId())
                .location(dto.getLocation())
                .category(dto.getCategory())
                .description(dto.getDescription())
                .priority(dto.getPriority())
                .preferredContact(dto.getPreferredContact())
                .attachments(dto.getAttachments())
                .status(TicketStatus.OPEN)
                .build();
        return ticketRepository.save(ticket);
    }

    @Override
    public List<Ticket> getMyTickets(String userId) {
        return ticketRepository.findByCreatedByUserId(userId);
    }

    @Override
    public List<Ticket> getAllTickets(TicketStatus status) {
        return status == null ? ticketRepository.findAll() : ticketRepository.findByStatus(status);
    }

    @Override
    public Ticket updateTicket(String ticketId, TicketUpdateDto dto) {
        Ticket ticket = findTicket(ticketId);
        ticket.setAssignedTechnicianId(dto.getAssignedTechnicianId());
        ticket.setStatus(dto.getStatus());
        ticket.setResolutionNotes(dto.getResolutionNotes());
        ticket.setRejectionReason(dto.getRejectionReason());
        Ticket saved = ticketRepository.save(ticket);

        notificationService.notifyUser(
                saved.getCreatedByUserId(),
                NotificationType.TICKET_STATUS_CHANGED,
                "Ticket status updated",
                "Your ticket status changed to " + saved.getStatus(),
                "TICKET",
                saved.getId()
        );
        return saved;
    }

    @Override
    public TicketComment addComment(String ticketId, TicketCommentDto dto) {
        Ticket ticket = findTicket(ticketId);
        TicketComment comment = TicketComment.builder()
                .ticketId(ticketId)
                .authorUserId(dto.getAuthorUserId())
                .content(dto.getContent())
                .build();
        TicketComment saved = ticketCommentRepository.save(comment);
        notificationService.notifyUser(
                ticket.getCreatedByUserId(),
                NotificationType.TICKET_COMMENT_ADDED,
                "New ticket comment",
                "A new comment was added to your ticket.",
                "TICKET",
                ticket.getId()
        );
        return saved;
    }

    @Override
    public List<TicketComment> listComments(String ticketId) {
        findTicket(ticketId);
        return ticketCommentRepository.findByTicketIdOrderByCreatedAtAsc(ticketId);
    }

    @Override
    public void deleteComment(String commentId, String requesterUserId) {
        TicketComment comment = ticketCommentRepository.findById(commentId)
                .orElseThrow(() -> new TicketNotFoundException("Comment not found: " + commentId));
        if (!comment.getAuthorUserId().equals(requesterUserId)) {
            throw new BusinessValidationException("Only the comment owner can delete this comment.");
        }
        ticketCommentRepository.delete(comment);
    }

    private Ticket findTicket(String ticketId) {
        return ticketRepository.findById(ticketId)
                .orElseThrow(() -> new TicketNotFoundException("Ticket not found with id: " + ticketId));
    }
}
