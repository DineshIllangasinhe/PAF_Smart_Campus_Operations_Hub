package com.smartcampus.modules.ticketing.web;

import com.smartcampus.common.api.ApiResponse;
import com.smartcampus.modules.ticketing.domain.Ticket;
import com.smartcampus.modules.ticketing.domain.TicketComment;
import com.smartcampus.modules.ticketing.domain.TicketStatus;
import com.smartcampus.modules.ticketing.dto.TicketCommentDto;
import com.smartcampus.modules.ticketing.dto.TicketCreateDto;
import com.smartcampus.modules.ticketing.dto.TicketUpdateDto;
import com.smartcampus.modules.ticketing.service.TicketService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/tickets")
@RequiredArgsConstructor
public class TicketController {

    private final TicketService ticketService;

    @PostMapping
    public ResponseEntity<ApiResponse<Ticket>> createTicket(@Valid @RequestBody TicketCreateDto dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success("Ticket created", ticketService.createTicket(dto)));
    }

    @GetMapping("/my")
    public ResponseEntity<ApiResponse<List<Ticket>>> getMyTickets(@RequestParam String userId) {
        return ResponseEntity.ok(ApiResponse.success("My tickets", ticketService.getMyTickets(userId)));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Ticket>>> getAllTickets(@RequestParam(required = false) TicketStatus status) {
        return ResponseEntity.ok(ApiResponse.success("Tickets", ticketService.getAllTickets(status)));
    }

    @PatchMapping("/{ticketId}")
    public ResponseEntity<ApiResponse<Ticket>> updateTicket(@PathVariable String ticketId, @Valid @RequestBody TicketUpdateDto dto) {
        return ResponseEntity.ok(ApiResponse.success("Ticket updated", ticketService.updateTicket(ticketId, dto)));
    }

    @PostMapping("/{ticketId}/comments")
    public ResponseEntity<ApiResponse<TicketComment>> addComment(
            @PathVariable String ticketId,
            @Valid @RequestBody TicketCommentDto dto) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Comment added", ticketService.addComment(ticketId, dto)));
    }

    @GetMapping("/{ticketId}/comments")
    public ResponseEntity<ApiResponse<List<TicketComment>>> listComments(@PathVariable String ticketId) {
        return ResponseEntity.ok(ApiResponse.success("Comments", ticketService.listComments(ticketId)));
    }

    @DeleteMapping("/comments/{commentId}")
    public ResponseEntity<ApiResponse<Void>> deleteComment(@PathVariable String commentId, @RequestParam String requesterUserId) {
        ticketService.deleteComment(commentId, requesterUserId);
        return ResponseEntity.ok(ApiResponse.success("Comment deleted", null));
    }
}
