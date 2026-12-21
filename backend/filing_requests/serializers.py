from rest_framework import serializers
from .models import BuyApartmentRequest, SellApartmentRequest, RentApartmentRequest, LeaseApartmentRequest, BuyOfficeRequest, SellOfficeRequest, RentOfficeRequest, LeaseOfficeRequest, BuyCommercialRequest, SellCommercialRequest, RentCommercialRequest, LeaseCommercialRequest
from .utils import validate_range


class BuyApartmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = BuyApartmentRequest
        fields = [
            "id",
            "user_type",
            "property_type",
            "district",
            "min_price", "max_price",
            "min_area", "max_area",
            "bedrooms",
            "year_built",
            "has_elevator", "has_storage", "has_balcony", "has_parking",
            "description"
        ]

    def validate(self, data):
        errors = {}

        validate_range(data, errors, "min_price", "max_price", "قیمت")
        validate_range(data, errors, "min_area", "max_area", "متراژ")

        if errors:
            raise serializers.ValidationError(errors)

        return data


class SellApartmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = SellApartmentRequest
        fields = [
            "id",
            "user_type",
            "property_type",
            "picture_1",
            "picture_2",
            "picture_3",
            "picture_4",
            "picture_5",
            "district",
            "address",
            "exact_area",
            "bedrooms",
            "year_built",
            "units_per_floor",
            "floor",
            "total_floors",
            "exact_price",
            "occupancy_status",
            "deed_status",
            "has_elevator", "has_storage", "has_balcony", "has_parking",
            "description"
        ]

      
class RentApartmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = RentApartmentRequest      
        fields = [
            "id",
            "user_type",
            "property_type",
            "district",
            "min_area",
            "max_area",
            "bedrooms",
            "year_built",
            "min_deposit",
            "max_deposit",
            "min_monthly_rent",
            "max_monthly_rent",
            "has_elevator", "has_parking", "has_storage", "has_balcony",
            "description" 
        ]

    def validate(self, data):
        errors = {}

        validate_range(data, errors, "min_monthly_rent", "max_monthly_rent", "اجاره ماهانه")
        validate_range(data, errors, "min_deposit", "max_deposit", "رهن")
        validate_range(data, errors, "min_area", "max_area", "متراژ")

        if errors:
            raise serializers.ValidationError(errors)

        return data


class LeaseApartmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = LeaseApartmentRequest
        fields = [
            "id",
            "user_type",
            "property_type",
            "picture_1",
            "picture_2",
            "picture_3",
            "picture_4",
            "picture_5",
            "district",
            "address",
            "exact_area",
            "bedrooms",
            "floor",
            "total_floors",
            "year_built",
            "exact_deposit", "exact_monthly_rent",
            "min_deposit", "max_deposit", "min_monthly_rent", "max_monthly_rent",
            "is_convertible",
            "has_elevator", "has_parking", "has_storage", "has_balcony",
            "description"
        ]

    def validate(self, data):
        errors = {}

        validate_range(data, errors, "min_monthly_rent", "max_monthly_rent", "اجاره ماهانه")
        validate_range(data, errors, "min_deposit", "max_deposit", "رهن")

        if errors:
            raise serializers.ValidationError(errors)

        return data


class BuyOfficeSerializer(serializers.ModelSerializer):
    class Meta:
        model = BuyOfficeRequest
        fields = [
            "id",
            "user_type",
            "property_type",
            "district",
            "min_price", "max_price",
            "min_area", "max_area",
            "rooms",
            "year_built",
            "deed_status",
            "has_elevator", "has_storage", "has_parking",
            "description"
        ]

    def validate(self, data):
        errors = {}

        validate_range(data, errors, "min_price", "max_price", "قیمت")
        validate_range(data, errors, "min_area", "max_area", "متراژ")

        if errors:
            raise serializers.ValidationError(errors)

        return data


class SellOfficeSerializer(serializers.ModelSerializer):
    class Meta:
        model = SellOfficeRequest
        fields = [
            "id",
            "user_type",
            "property_type",
            "picture_1",
            "picture_2",
            "picture_3",
            "picture_4",
            "picture_5",
            "district",
            "address",
            "exact_area",
            "rooms",
            "year_built",
            "units_per_floor",
            "floor",
            "total_floors",
            "exact_price",
            "deed_status",
            "has_elevator", "has_storage", "has_parking",
            "description"
        ]


class RentOfficeSerializer(serializers.ModelSerializer):
    class Meta:
        model = RentOfficeRequest
        fields = [
            "id",
            "user_type",
            "property_type",
            "district",
            "min_area",
            "max_area",
            "rooms",
            "year_built",
            "min_deposit",
            "max_deposit",
            "min_monthly_rent",
            "max_monthly_rent",
            "deed_status",
            "has_elevator", "has_parking", "has_storage",
            "description"
        ]

    def validate(self, data):
        errors = {}

        validate_range(data, errors, "min_monthly_rent", "max_monthly_rent", "اجاره ماهانه")
        validate_range(data, errors, "min_deposit", "max_deposit", "رهن")
        validate_range(data, errors, "min_area", "max_area", "متراژ")

        if errors:
            raise serializers.ValidationError(errors)

        return data


class LeaseOfficeSerializer(serializers.ModelSerializer):
    class Meta:
        model = LeaseOfficeRequest
        fields = [
            "id",
            "user_type",
            "property_type",  
            "picture_1",
            "picture_2",
            "picture_3",
            "picture_4",
            "picture_5",
            "district",
            "address",
            "exact_area",
            "rooms",
            "floor",
            "total_floors",
            "year_built",
            "exact_deposit", "exact_monthly_rent",
            "min_deposit", "max_deposit", "min_monthly_rent", "max_monthly_rent",
            "is_convertible",
            "deed_status",
            "has_elevator", "has_parking", "has_storage",
            "description"
        ]

    def validate(self, data):
        errors = {}

        validate_range(data, errors, "min_monthly_rent", "max_monthly_rent", "اجاره ماهانه")
        validate_range(data, errors, "min_deposit", "max_deposit", "رهن")

        if errors:
            raise serializers.ValidationError(errors)

        return data


class BuyCommercialSerializer(serializers.ModelSerializer):
    class Meta:
        model = BuyCommercialRequest
        fields = [
            "id",
            "user_type",
            "property_type",
            "district",
            "min_price", "max_price",
            "min_area", "max_area",
            "rooms",
            "year_built",
            "deed_status",
            "has_elevator", "has_storage", "has_parking",
            "description"
        ]

    def validate(self, data):
        errors = {}

        validate_range(data, errors, "min_price", "max_price", "قیمت")
        validate_range(data, errors, "min_area", "max_area", "متراژ")

        if errors:
            raise serializers.ValidationError(errors)

        return data


class SellCommercialSerializer(serializers.ModelSerializer):
    class Meta:
        model = SellCommercialRequest
        fields = [
            "id",
            "user_type",
            "property_type",
            "picture_1",
            "picture_2",
            "picture_3",
            "picture_4",
            "picture_5",
            "district",
            "address",
            "exact_area",
            "rooms",
            "year_built",
            "units_per_floor",
            "floor",
            "total_floors",
            "exact_price",
            "deed_status",
            "has_elevator", "has_storage", "has_parking",
            "description"
        ]


class RentCommercialSerializer(serializers.ModelSerializer):
    class Meta:
        model = RentCommercialRequest
        fields = [
            "id",
            "user_type",
            "property_type",
            "district",
            "min_area",
            "max_area",
            "rooms",
            "year_built",
            "min_deposit",
            "max_deposit",
            "min_monthly_rent",
            "max_monthly_rent",
            "has_elevator", "has_parking", "has_storage",
            "description"
        ]

    def validate(self, data):
        errors = {}

        validate_range(data, errors, "min_monthly_rent", "max_monthly_rent", "اجاره ماهانه")
        validate_range(data, errors, "min_deposit", "max_deposit", "رهن")
        validate_range(data, errors, "min_area", "max_area", "متراژ")

        if errors:
            raise serializers.ValidationError(errors)

        return data


class LeaseCommercialSerializer(serializers.ModelSerializer):
    class Meta:
        model = LeaseCommercialRequest
        fields = [
            "id",
            "user_type",
            "property_type",
            "picture_1",
            "picture_2",
            "picture_3",
            "picture_4",
            "picture_5",
            "district",
            "address",
            "exact_area",
            "rooms",
            "floor",
            "total_floors",
            "year_built",
            "exact_deposit", "exact_monthly_rent",
            "min_deposit", "max_deposit", "min_monthly_rent", "max_monthly_rent",
            "is_convertible",
            "deed_status",
            "has_elevator", "has_parking", "has_storage",
            "description"
        ]

    def validate(self, data):
        errors = {}
    
        validate_range(data, errors, "min_monthly_rent", "max_monthly_rent", "اجاره ماهانه")
        validate_range(data, errors, "min_deposit", "max_deposit", "رهن")
        
        if errors:
            raise serializers.ValidationError(errors)

        return data


SERIALIZER_MAP = { #this mapping is for RequestListView
    BuyApartmentRequest: BuyApartmentSerializer,
    SellApartmentRequest: SellApartmentSerializer,
    RentApartmentRequest: RentApartmentSerializer,
    LeaseApartmentRequest: LeaseApartmentSerializer,
    BuyOfficeRequest: BuyOfficeSerializer,
    SellOfficeRequest: SellOfficeSerializer,
    RentOfficeRequest: RentOfficeSerializer,
    LeaseOfficeRequest: LeaseOfficeSerializer,
    BuyCommercialRequest: BuyCommercialSerializer,
    SellCommercialRequest: SellCommercialSerializer,
    RentCommercialRequest: RentCommercialSerializer,
    LeaseCommercialRequest: LeaseCommercialSerializer
}