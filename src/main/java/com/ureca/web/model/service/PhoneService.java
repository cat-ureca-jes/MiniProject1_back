package com.ureca.web.model.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ureca.web.model.UplusException;
import com.ureca.web.model.dao.PhoneDao;
import com.ureca.web.model.dto.Phone;
import com.ureca.web.model.dto.PhoneDetailDto;

@Service
public class PhoneService {
	
	@Autowired
	PhoneDao phoneDao;
	
	public List<Phone> getPhones() throws UplusException{
		try {
			return phoneDao.getPhones();
		}catch(Exception e) {
			e.printStackTrace();
			throw new UplusException("잠시 후 다시 시도해주세요");
		}
	}

	public PhoneDetailDto getPhoneDetail(int no) {
		return phoneDao.selectPhoneDetailWithOffers(no);
		
	}

}
