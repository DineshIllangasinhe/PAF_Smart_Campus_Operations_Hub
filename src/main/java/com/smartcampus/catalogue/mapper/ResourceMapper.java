package com.smartcampus.catalogue.mapper;

import com.smartcampus.catalogue.domain.Resource;
import com.smartcampus.catalogue.dto.ResourceRequestDto;
import com.smartcampus.catalogue.dto.ResourceResponseDto;
import org.mapstruct.BeanMapping;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;

import java.util.List;

@Mapper(componentModel = "spring")
public interface ResourceMapper {

    Resource toEntity(ResourceRequestDto requestDto);

    ResourceResponseDto toResponseDto(Resource resource);

    List<ResourceResponseDto> toResponseDtoList(List<Resource> resources);

    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntityFromDto(ResourceRequestDto requestDto, @MappingTarget Resource resource);
}
