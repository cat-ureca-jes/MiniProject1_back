package com.ureca.web.model.dao;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;

import com.ureca.web.model.dto.Phone;
import com.ureca.web.model.dto.PhoneDetailDto;

@Mapper
public interface PhoneDao {
	
	public List<Phone> getPhones();

	public PhoneDetailDto  selectPhoneDetailWithOffers(int no);

}
