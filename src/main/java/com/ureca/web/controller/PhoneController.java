package com.ureca.web.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ureca.web.model.UplusException;
import com.ureca.web.model.dto.Member;
import com.ureca.web.model.dto.Phone;
import com.ureca.web.model.dto.PhoneDetailDto;
import com.ureca.web.model.service.PhoneService;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;

import org.springframework.web.bind.annotation.RequestParam;

@RestController
public class PhoneController {

	@Autowired
	PhoneService phoneService;

	@GetMapping("/getPhones")
	public List<Phone> getPhones(HttpServletRequest request) {
		try {

			return phoneService.getPhones();

		} catch (UplusException e) {
			return null;
		}
	}

	@GetMapping("/phone/{no}")
	public ResponseEntity<PhoneDetailDto> getPhoneDetail(@PathVariable int no) {
		System.out.println(no);

		PhoneDetailDto phoneDetail = phoneService.getPhoneDetail(no);
		if (phoneDetail != null) {
			return new ResponseEntity<>(phoneDetail, HttpStatus.OK);
		} else {
			return new ResponseEntity<>(HttpStatus.NOT_FOUND);
		}
	}

}
