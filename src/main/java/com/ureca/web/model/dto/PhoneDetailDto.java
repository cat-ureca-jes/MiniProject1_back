package com.ureca.web.model.dto;

import java.time.LocalDate;
import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data // Getter, Setter, toString, equals, hashCode 자동 생성
@NoArgsConstructor // 기본 생성자 자동 생성
@AllArgsConstructor // 모든 필드를 인자로 받는 생성자 자동 생성
@Builder // 빌더 패턴 사용 가능하게 함
public class PhoneDetailDto {
    private int no;
    private String title;
    private int price; // 기기 정가 (할인 미적용)
    private String img;
//    private String manufacturer; // 제조사
//    private String description; // 전화기 설명

    // 전화기에 적용 가능한 요금제 및 프로모션 정보 목록
    private List<ApplicableOffer> offers;

    // 내부 클래스로 적용 가능한 요금제/프로모션 조합 정보를 정의합니다.
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class ApplicableOffer {
        // Plan 정보
        private int planId;
        private String planName; //요금제 이름 (고유값)
        private int monthlyFee; //월정액
        private String dataAllowance; //데이터 제공량 (예: '10GB', '무제한')
        private String talkAllowance; //통화 제공량
        private String smsAllowance; //문자 제공량
        private int contractPeriod; //기본 약정 기간 (개월)
        private String planDescription; //요금제 상세 설명

        // Promotion 정보 (프로모션이 없는 조합일 경우 필드는 null이 될 수 있습니다)
        private Integer promoId; // null 가능하므로 Integer
        private String promoName; //프로모션 이름 (예: '제휴카드 할인', '신규 가입 혜택')
        private String promoType; //프로모션 유형 (예: '할인', '사은품', '포인트')
        private Integer discountValue; // 할인 금액 (null 가능)
        private Double discountRate; // 할인율 (null 가능)
        private String promoDescription; //프로모션 상세 설명
        private LocalDate promoStartDate; //프로모션 시작일
        private LocalDate promoEndDate; //프로모션 종료일

        // phone_plan_promotion 테이블의 추가 정보
        private int monthlyDiscountAmount; // 이 조합으로 적용 시 월별 할인 금액
        private int deviceDiscountAmount;  // 이 조합으로 적용 시 기기값 할인 금액
        private LocalDate offerApplicableStartDate; //이 조건의 적용 시작일
        private LocalDate offerApplicableEndDate; //이 조건의 적용 종료일
    }
}