using Adly.Application.DTOs;
using Adly.Domain.Entities;
using AutoMapper;

namespace Adly.Application.Mappings;

public class MappingProfile : Profile
{
    public MappingProfile()
    {
        CreateMap<Ad, AdDto>()
            .ForMember(dest => dest.CategoryName,    opt => opt.MapFrom(src => src.Category.Name))
            .ForMember(dest => dest.SubCategoryName, opt => opt.MapFrom(src => src.SubCategory != null ? src.SubCategory.Name : null))
            .ForMember(dest => dest.UserName,        opt => opt.MapFrom(src => src.User.Name));

        CreateMap<AdCreateDto, Ad>()
            .ForMember(dest => dest.Status, opt => opt.Ignore())
            .ForMember(dest => dest.Price,
                opt => opt.MapFrom((src, _) => src.Type == Domain.Enums.AdType.Commercial ? src.Price : null));

        CreateMap<AdUpdateDto, Ad>()
            .ForMember(dest => dest.Price,
                opt => opt.MapFrom((src, _) => src.Type == Domain.Enums.AdType.Commercial ? src.Price : null));

        CreateMap<Category, CategoryDto>();

        CreateMap<User, UserProfileDto>()
            .ForMember(dest => dest.Ads, opt => opt.MapFrom(src => src.Ads));
    }
}
